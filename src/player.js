// First-person player controller with smooth acceleration, head-bob, coyote jump, collision sliding, and carry spring physics

import * as THREE from 'three';
import { PLAYER_CONFIG } from './constants.js';

export class PlayerController {
  constructor(camera, facility, soundEngine) {
    this.camera = camera;
    this.facility = facility;
    this.sound = soundEngine;

    this.position = new THREE.Vector3(0, 0, 22.8);
    this.velocity = new THREE.Vector3();
    this.yaw = 0; // 0 looks toward -Z (straight down Cryo Bay toward the airlock & Echo!)
    this.pitch = -0.04;
    this.smoothYaw = 0;
    this.smoothPitch = -0.04;

    this.grounded = true;
    this.coyoteTimer = 0;
    this.bobPhase = 0;
    this.landDip = 0;
    this.keys = new Set();
    this.enabled = false;
    this.locked = false;

    this.health = 100;
    this.maxHealth = 100;
    this.hurtFlash = 0;
    this.hasKeycard = false;
    this.hasWrench = false;
    this.heldPropId = null;

    this.mouseSensitivity = 1.0;
    this.headBobEnabled = true;

    this._forward = new THREE.Vector3();
    this._right = new THREE.Vector3();
    this._tmpQuat = new THREE.Quaternion();
    this._euler = new THREE.Euler(0, 0, 0, 'YXZ');

    this._bindEvents();
  }

  _bindEvents() {
    window.addEventListener('keydown', (e) => {
      this.keys.add(e.code);
      if (e.code === 'Space' && this.enabled) e.preventDefault();
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
    window.addEventListener('mousemove', (e) => {
      if (!this.enabled || !this.locked) return;
      const sens = 0.0021 * this.mouseSensitivity;
      this.yaw -= e.movementX * sens;
      this.pitch = Math.max(-1.42, Math.min(1.42, this.pitch - e.movementY * sens));
    });
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement !== null;
    });
  }

  reset() {
    this.position.set(0, 0, 22.8);
    this.velocity.set(0, 0, 0);
    this.yaw = 0;
    this.pitch = -0.04;
    this.smoothYaw = 0;
    this.smoothPitch = -0.04;
    this.health = 100;
    this.hurtFlash = 0;
    this.hasKeycard = false;
    this.hasWrench = false;
    this.heldPropId = null;
    this.keys.clear();
  }

  damage(amount) {
    this.health = Math.max(0, this.health - amount);
    this.hurtFlash = 1.0;
  }

  getEyePosition(out = new THREE.Vector3()) {
    return out.set(this.position.x, this.position.y + PLAYER_CONFIG.eyeHeight, this.position.z);
  }

  getLookDirection(out = new THREE.Vector3()) {
    this._euler.set(this.smoothPitch, this.smoothYaw, 0, 'YXZ');
    return out.set(0, 0, -1).applyEuler(this._euler).normalize();
  }

  update(dt) {
    if (this.hurtFlash > 0) this.hurtFlash = Math.max(0, this.hurtFlash - dt * 2.4);

    if (this.enabled) {
      // Passive subtle shield regen when not taking EMP hits
      if (this.health > 0 && this.health < this.maxHealth && this.hurtFlash <= 0) {
        this.health = Math.min(this.maxHealth, this.health + dt * 1.4);
      }

      // Compute horizontal wish vector
      let fwd = 0;
      let side = 0;
      if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) fwd += 1;
      if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) fwd -= 1;
      if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) side += 1;
      if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) side -= 1;

      const sprinting = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
      const targetSpeed = sprinting ? PLAYER_CONFIG.sprintSpeed : PLAYER_CONFIG.walkSpeed;

      this._forward.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
      this._right.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));

      const wishX = this._forward.x * fwd + this._right.x * side;
      const wishZ = this._forward.z * fwd + this._right.z * side;
      const wishLen = Math.hypot(wishX, wishZ);
      const vxTarget = wishLen > 0 ? (wishX / wishLen) * targetSpeed : 0;
      const vzTarget = wishLen > 0 ? (wishZ / wishLen) * targetSpeed : 0;

      const accel = this.grounded ? 12.5 : 4.2;
      this.velocity.x += (vxTarget - this.velocity.x) * Math.min(1, dt * accel);
      this.velocity.z += (vzTarget - this.velocity.z) * Math.min(1, dt * accel);

      // Coyote jump
      if (this.grounded) this.coyoteTimer = 0.12;
      else this.coyoteTimer -= dt;

      if (this.keys.has('Space') && this.coyoteTimer > 0) {
        this.velocity.y = PLAYER_CONFIG.jumpVelocity;
        this.grounded = false;
        this.coyoteTimer = 0;
        this.sound?.playJump();
      }

      // Gravity
      const wasGrounded = this.grounded;
      const prevVy = this.velocity.y;
      this.velocity.y -= PLAYER_CONFIG.gravity * dt;

      let nx = this.position.x + this.velocity.x * dt;
      let ny = this.position.y + this.velocity.y * dt;
      let nz = this.position.z + this.velocity.z * dt;

      // Support deck check (floor, benches, catwalk, elevator)
      const supportY = this.facility.getSurfaceHeight(nx, nz, this.position.y);
      if (ny <= supportY) {
        if (!wasGrounded && prevVy < -3.2) {
          this.landDip = Math.min(0.18, Math.abs(prevVy) * 0.018);
          this.sound?.playLand(Math.min(1, Math.abs(prevVy) / 10));
        }
        ny = supportY;
        this.velocity.y = 0;
        this.grounded = true;
      } else {
        this.grounded = false;
      }

      // Solid horizontal wall & prop collision sliding
      const hit = this.facility.resolveHorizontalCircle(nx, ny + 0.9, nz, PLAYER_CONFIG.radius);
      this.position.set(hit.x, ny, hit.z);

      // Head-bob & mechanical footsteps
      const horizSpeed = Math.hypot(this.velocity.x, this.velocity.z);
      if (this.grounded && horizSpeed > 0.7) {
        this.bobPhase += dt * (sprinting ? 12.2 : 8.4);
        this.sound?.playFootstep(sprinting);
      } else {
        this.bobPhase += dt * 1.4;
      }
      this.landDip *= Math.max(0, 1 - dt * 10);
    }

    // Subtle camera inertia smoothing
    const camLerp = Math.min(1, dt * 24);
    this.smoothYaw += (this.yaw - this.smoothYaw) * camLerp;
    this.smoothPitch += (this.pitch - this.smoothPitch) * camLerp;

    const horizSpeed = Math.hypot(this.velocity.x, this.velocity.z);
    const bobScale = this.headBobEnabled && this.grounded && horizSpeed > 0.5 ? Math.min(1, horizSpeed / 5.2) : 0;
    const bobY = Math.sin(this.bobPhase) * 0.048 * bobScale;
    const bobX = Math.cos(this.bobPhase * 0.5) * 0.025 * bobScale;

    this.camera.position.set(
      this.position.x + Math.cos(this.smoothYaw) * bobX,
      this.position.y + PLAYER_CONFIG.eyeHeight + bobY - this.landDip,
      this.position.z - Math.sin(this.smoothYaw) * bobX
    );
    this._euler.set(this.smoothPitch, this.smoothYaw, 0, 'YXZ');
    this._tmpQuat.setFromEuler(this._euler);
    this.camera.quaternion.copy(this._tmpQuat);
  }
}
