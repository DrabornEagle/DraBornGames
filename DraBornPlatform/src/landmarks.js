// Background silhouettes share the island draw call, even on mobile.
export function landmark(b, theme, level, x, y, z, variant) {
  const beam = (dx, dy, dz, w, h, d, color, rz = 0) => b(x + dx, y + dy, z + dz, w, h, d, color, rz)
  switch (level) {
    case 1: {
      // Moored air-sloops with a bellied sail and striped pennant.
      for (let j = 0; j < 3; j++)
        beam(0, 0.42 + j * 0.43, 0, 4.5 + j * 0.93, 0.49, 2.1 + j * 0.43, j === 2 ? 0xffbb40 : 0x95412b)
      beam(0, 4, 0, 0.25, 7, 0.25, 0x823b2c)
      for (let j = 0; j < 6; j++) {
        const width = 4.3 - j * 0.46
        beam(
          0.09 + 0.12 * j,
          2.13 + j * 0.77,
          0.23 + Math.sin(j * 0.61) * 0.55,
          width,
          0.8,
          0.22,
          j % 3 ? 0xfff1ca : theme.accent
        )
      }
      beam(0.74, 7.3, 0, 1.6, 0.74, 0.21, 0xe32b53)
      for (const d of [-1, 1]) beam(d * 2.88, 1.7, 0, 1.8, 0.22, 0.24, 0x834125, d * 0.35)
      break
    }
    case 2: {
      // Two halves of a broken observatory.
      for (let i = 0; i < 22; i++) {
        const a = (i * Math.PI) / 12
        if (i % 9 === variant % 9) continue
        beam(3.6 * Math.sin(a), 4.1 + 3.6 * Math.cos(a), 0, 0.89, 0.62, 0.8, i % 3 ? 0x824b98 : 0xffbc45, -a)
      }
      beam(0, 4.1, 0, 1.44, 1.44, 1.44, 0xff3f73, 0.785)
      beam(0, 0.49, 0, 4.2, 1, 3.6, 0x412a6a)
      break
    }
    case 3: {
      for (let i = -1; i <= 1; i++) {
        const h = i ? 4.23 : 6.72
        beam(i * 2.25, h * 0.5, 0, 2.19, h, 2.51, 0xb0ebff)
        beam(i * 2.25, h * 0.6, 1.29, 0.61, 1.67, 0.15, 0x236bb9)
        beam(i * 2.25, h - 0.33, 0, 2.62, 0.67, 2.97, 0xffffff)
        for (let j = 0; j < 5; j++)
          beam(i * 2.25, h + 0.34 + j * 0.54, 0, 2.82 - j * 0.57, 0.57, 2.82 - j * 0.57, 0x3884ce)
        beam(i * 2.25, h + 3.16, 0, 0.16, 1.12, 0.16, 0xffd63b)
        beam(i * 2.25 + 0.58, h + 3.52, 0, 1.1, 0.56, 0.18, 0xff4174)
      }
      break
    }
    case 4: {
      for (let j = 0; j < 3; j++) {
        const h = 6 - j * 1.54
        beam(j * 2 - 2, h * 0.5, 0, 1.53, h, 1.53, 0x302039)
        for (let i = 0; i < 3; i++) beam(j * 2 - 2, h - 0.32 - i * 1.26, 0, 1.81, 0.32, 1.81, 0xff6415)
        for (let i = 0; i < 6; i++)
          beam(
            j * 2 - 2 + Math.sin(i) * 0.43,
            h + i * 0.57,
            Math.cos(i) * 0.49,
            0.35,
            0.37,
            0.46,
            i % 2 ? 0xffb614 : 0xff3d0f
          )
      }
      break
    }
    case 6: {
      // Shrine gates and hanging lanterns
      for (const d of [-1, 1]) {
        beam(2.2 * d, 3, 0, 0.45, 6.6, 0.58, 0xdf3522, -d * 0.042)
        beam(2.12 * d, 0.62, 0, 0.61, 1.25, 0.78, 0x2d284d)
        beam(3.18 * d, 5.38, 0.05, 0.08, 1.37, 0.08, 0x563146)
        beam(3.18 * d, 4.81, 0, 0.7, 0.94, 0.72, 0xff7720)
        beam(3.18 * d, 4.81, 0.37, 0.45, 0.64, 0.07, 0xffe76f)
        beam(3.18 * d, 4.31, 0, 0.72, 0.13, 0.71, 0x712943)
        beam(3.65 * d, 6.41, 0, 1.71, 0.33, 1.27, 0x23254e, d * 0.27)
      }
      beam(0, 4.78, 0, 6.15, 0.37, 0.66, 0xca242b)
      beam(0, 5.87, 0, 7.4, 0.52, 0.87, 0xe53519)
      beam(0, 6.19, 0, 6.28, 0.38, 1.27, 0x252348)
      beam(0, 5.26, 0.36, 0.98, 1.25, 0.22, 0xffd34b)
      beam(0, 5.26, 0.52, 0.67, 0.94, 0.17, 0x282847)
      break
    }
    case 7: {
      const c = [0xfa4975, 0x20dbbf, 0x8761fb][variant % 3]
      beam(0, 2, 0, 0.44, 4.33, 0.44, 0xfff5d1)
      for (let j = 0; j < 23; j++) {
        const a = j * 0.65,
          r = 0.11 * j
        beam(Math.sin(a) * r, 5 + Math.cos(a) * r, 0, 0.96, 0.63, 0.81, c, -a)
        beam(Math.sin(a) * (r + 0.49), 5 + Math.cos(a) * (r + 0.49), -0.04, 1.57, 0.51, 0.79, 0xffeed9, -a)
      }
      for (let j = 0; j < 6; j++) beam(-2, 1 + j * 0.48, 0.5, 1.17, 0.51, 1.13, j % 2 ? c : 0xffffff)
      break
    }
    case 8: {
      for (let i = -1; i <= 1; i++) {
        const color = i === 0 ? 0xff6583 : 0x9877ff,
          h = i === 0 ? 5.8 : 2.7
        beam(i * 2, h * 0.5, 0, 0.63, h, 0.61, color)
        for (const d of [-1, 1]) {
          beam(i * 2 + d * 0.53, h * 0.6, 0.13, 1.4, 0.49, 0.43, color, d * 0.42)
          beam(i * 2 + d * 1.01, h * 0.6 + 0.78, 0.14, 0.46, 1.31, 0.51, color)
          beam(i * 2 + d * 1.01, h * 0.6 + 1.37, 0.14, 0.53, 0.33, 0.57, 0xffb0b4)
        }
        for (let j = 0; j < 4; j++)
          beam(
            i * 2 + Math.sin(i + j) * 0.32,
            h + 1 + j * 1.38,
            0,
            0.44 - 0.07 * j,
            0.44 - 0.07 * j,
            0.44 - 0.07 * j,
            0xaaffff,
            0.78
          )
      }
      break
    }
    case 9: {
      for (let i = 0; i < 10; i++) {
        const r = 7.7 - i * 0.75
        beam(0, 0.32 + i * 0.61, 0, r, 0.65, r, i > 7 ? 0xffbb10 : i % 3 === 0 ? 0xe38235 : 0xffb453)
      }
      beam(0, 1.27, 3.58, 1.61, 2.47, 0.79, 0x443566)
      beam(0, 1.23, 4, 1.11, 1.96, 0.1, 0x2dcbd0)
      for (const d of [-1, 1]) beam(2.64 * d, 2.3, 3.09, 0.68, 4.82, 0.73, 0xffd36b)
      break
    }
    case 10: {
      const col = variant % 2 ? 0xf545bc : 0x3af8ff
      for (let i = 0; i < 2; i++) {
        const h = 7 + (variant % 5) * 1.84 - i * 2.7,
          xx = 2.1 - 4.2 * i
        beam(xx, h / 2, -i, 3.85, h, 3.52, 0x231447)
        beam(xx, h, -i, 3.91, 0.22, 3.61, col)
        beam(xx + 1.65, h / 2, 1.8 - i, 0.13, h, 0.13, col)
        beam(xx, h + 1.5, -i, 0.13, 3, 0.13, 0x37216c)
        beam(xx, h + 3, -i, 0.35, 0.35, 0.35, col)
        for (let j = 0; j < h - 1; j += 1.1) beam(xx - 0.11, j + 0.71, 1.8 - i, 2.2, 0.34, 0.17, col)
      }
      break
    }
    case 11: {
      for (let j = -4; j <= 4; j++) {
        const r = 5.65 - 0.24 * j * j
        beam(0, 4 + j * 0.77, 0, r, 0.8, r, j % 2 ? 0xe07c0a : 0xffb90e)
      }
      beam(0, 4, 2.84, 2.1, 2.1, 0.47, 0xffde59, 0.785)
      beam(0, 4, 3.09, 1.57, 1.57, 0.3, 0x512343, 0.785)
      for (const d of [-1, 1])
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3
          beam(d * 3.82 + Math.cos(a) * 1.19, 5.39 + Math.sin(a) * 1.19, 0.1, 0.32, 1.59, 0.51, 0xffc526, a)
        }
      break
    }
    case 5: {
      const radius = 2 + (variant % 3) * 0.32
      for (let j = -3; j <= 3; j++) {
        const width = 2 * radius - j * j * 0.32
        beam(0, 5 + j * 0.62, 0, width, 0.66, width, [0xce67ee, 0x6566f3, 0x57e2de][(j + 3) % 3])
      }
      for (let i = 0; i < 36; i++) {
        const a = (i * Math.PI) / 18
        beam(
          radius * 1.64 * Math.cos(a),
          5 + 1.57 * Math.cos(a),
          radius * 1.6 * Math.sin(a),
          0.9,
          0.24,
          0.82,
          i % 3 ? 0xffce49 : 0xff894a
        )
      }
      break
    }
  }
}
