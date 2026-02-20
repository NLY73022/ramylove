# Neon Heart Particles Animation

An animated canvas visualization featuring a glowing neon heart shape with flowing particle effects.

## Overview

This project creates a mesmerizing particle animation where particles spawn from and flow around a parametric heart curve, rendered with neon blue colors and glow effects.

## Files

- **[index.html](index.html)** - Main HTML structure containing the canvas element and title overlay
- **[script.js](script.js)** - Core animation logic and particle system
- **[style.css](style.css)** - Styling with neon color theme and responsive layout

## How It Works

### Canvas Setup
The [`resize`](script.js) function sets up the canvas to fill the viewport and handles device pixel ratio for sharp rendering on high-DPI displays.

### Particle System
- **[`Particle`](script.js) class** - Each particle has properties for position, velocity, color, size, and lifetime
- **1200 particles** are created and continuously animated
- Particles spawn on the heart curve or at the center, then drift upward with randomized motion
- Each particle fades in/out based on its lifetime (2-4.5 seconds)

### Heart Shape
The [`heartPoint`](script.js) function implements the classic parametric heart equation:
- $x = 16 \sin^3(t)$
- $y = 13\cos(t) - 5\cos(2t) - 2\cos(3t) - \cos(4t)$

### Visual Effects
- **[`drawBaseGlow`](script.js)** - Creates a glowing ellipse at the base of the heart
- **[`drawHeartOutline`](script.js)** - Draws the heart outline with neon glow and shadow
- Particles use additive blending (`lighter` composite mode) for bright neon effect

### Color Palette
Five shades of neon blue defined in the `palette` array, ranging from deep blue to light cyan.

## Running the Project

Simply open [index.html](index.html) in a web browser. No build process or dependencies required.

## Customization

- Adjust `particleCount` to change particle density
- Modify the `palette` array for different colors
- Change `scale` calculation in [`resize`](script.js) to adjust heart size
- Edit `.title` text in [index.html](index.html) to customize the message
  
