# Encrypted Text Component for WeWeb

A custom WeWeb component that displays text with an encryption/decryption animation effect. Characters start as random gibberish and gradually reveal themselves to show the actual text.

## Features

- Text reveals character by character with customizable speed
- Random character scrambling effect with customizable speed
- Custom character set support
- Styling options for both encrypted and revealed states
- Animation completion event trigger
- Intersection Observer integration (animation starts when component is in view)
- Restart animation action (can be triggered from other components)
- Debug mode for troubleshooting

## Properties

### Content
- **Text Content**: The text to display with the encryption effect

### Settings
- **Reveal Speed (ms)**: Time in milliseconds between revealing each character (lower is faster)
- **Scramble Speed (ms)**: Time in milliseconds between gibberish flips for unrevealed characters (lower is more jittery)
- **Custom Character Set**: Optional custom character set to use for the gibberish effect
- **Debug Mode**: Enables a debug panel with information and a restart button

### Style
- **Text Color**: Main text color
- **Font Size**: Font size for the text
- **Font Weight**: Font weight for the text
- **CSS Class**: Additional CSS class to apply to the component
- **Encrypted CSS Class**: CSS class for styling the encrypted/scrambled characters
- **Encrypted Color**: Color for encrypted characters
- **Encrypted Opacity**: Opacity for encrypted characters
- **Revealed CSS Class**: CSS class for styling the revealed characters
- **Revealed Color**: Color for revealed characters
- **Revealed Opacity**: Opacity for revealed characters

## Events

- **On Animation Complete**: Triggered when the text has fully revealed

## Actions

- **Restart Animation**: Restarts the animation from the beginning

## Usage Examples

### Basic Usage
Add the component to your page and set the text content.

### Styling
Customize the appearance using the style properties. You can set different colors and opacities for encrypted and revealed states.

### Animation Speed
Adjust the reveal and scramble speeds to create different effects:
- Fast reveal with slow scrambling: Quick text reveal with subtle background noise
- Slow reveal with fast scrambling: Dramatic reveal with intense scrambling effect

### Custom Character Set
Provide your own character set to change the scrambling effect. For example:
- Numbers only: "0123456789"
- Binary: "01"
- Custom symbols: "!@#$%^&*()"

## Implementation Details

The component uses Vue.js Composition API and follows WeWeb best practices for reactivity and styling. It implements Intersection Observer to start the animation when the component comes into view.

## Installation

To run locally, first install all dependencies with `npm i`

## Start

To serve locally, run `npm run serve --port=[PORT]`, and then go to Weweb editor, open developer popup and add your custom element.

## Build

Before release, you can check build error by running `npm run build --name=encrypted-text`
