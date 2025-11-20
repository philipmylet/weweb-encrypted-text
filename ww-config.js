export default {
  editor: {
    label: {
      en: "Encrypted Text",
    },
    icon: "text",
  },
  properties: {
    text: {
      label: {
        en: "Text Content",
      },
      type: "Text",
      section: "content",
      defaultValue: "Hello, encrypted world!",
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Text to display with encryption effect"
      },
      /* wwEditor:end */
    },
    textColor: {
      label: {
        en: "Text Color",
      },
      type: "Color",
      section: "style",
      defaultValue: "#000000",
      bindable: true,
    },
    fontSize: {
      label: {
        en: "Font Size",
      },
      type: "Length",
      section: "style",
      defaultValue: "inherit",
      bindable: true,
    },
    fontWeight: {
      label: {
        en: "Font Weight",
      },
      type: "TextSelect",
      section: "style",
      options: {
        options: [
          { value: "inherit", label: "Inherit" },
          { value: "normal", label: "Normal" },
          { value: "bold", label: "Bold" },
          { value: "100", label: "100" },
          { value: "200", label: "200" },
          { value: "300", label: "300" },
          { value: "400", label: "400" },
          { value: "500", label: "500" },
          { value: "600", label: "600" },
          { value: "700", label: "700" },
          { value: "800", label: "800" },
          { value: "900", label: "900" },
        ]
      },
      defaultValue: "inherit",
      bindable: true,
    },
    revealDelayMs: {
      label: {
        en: "Reveal Speed (ms)",
      },
      type: "Number",
      section: "settings",
      defaultValue: 50,
      min: 10,
      max: 500,
      step: 10,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "number",
        tooltip: "Time in milliseconds between revealing each character. Lower is faster."
      },
      /* wwEditor:end */
    },
    flipDelayMs: {
      label: {
        en: "Scramble Speed (ms)",
      },
      type: "Number",
      section: "settings",
      defaultValue: 50,
      min: 10,
      max: 500,
      step: 10,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "number",
        tooltip: "Time in milliseconds between gibberish flips for unrevealed characters. Lower is more jittery."
      },
      /* wwEditor:end */
    },
    charset: {
      label: {
        en: "Custom Character Set",
      },
      type: "Text",
      section: "settings",
      defaultValue: "",
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Optional custom character set to use for the gibberish effect. Leave empty for default set."
      },
      /* wwEditor:end */
    },
    debugMode: {
      label: {
        en: "Debug Mode",
      },
      type: "OnOff",
      section: "settings",
      defaultValue: false,
      bindable: true,
    },
    className: {
      label: {
        en: "CSS Class",
      },
      type: "Text",
      section: "style",
      defaultValue: "",
      bindable: true,
    },
    encryptedClassName: {
      label: {
        en: "Encrypted CSS Class",
      },
      type: "Text",
      section: "style",
      defaultValue: "encrypted",
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "CSS class for styling the encrypted/scrambled characters"
      },
      /* wwEditor:end */
    },
    encryptedColor: {
      label: {
        en: "Encrypted Color",
      },
      type: "Color",
      section: "style",
      defaultValue: "",
      bindable: true,
    },
    encryptedOpacity: {
      label: {
        en: "Encrypted Opacity",
      },
      type: "Number",
      section: "style",
      defaultValue: 0.85,
      min: 0,
      max: 1,
      step: 0.05,
      bindable: true,
    },
    revealedClassName: {
      label: {
        en: "Revealed CSS Class",
      },
      type: "Text",
      section: "style",
      defaultValue: "revealed",
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "CSS class for styling the revealed characters"
      },
      /* wwEditor:end */
    },
    revealedColor: {
      label: {
        en: "Revealed Color",
      },
      type: "Color",
      section: "style",
      defaultValue: "",
      bindable: true,
    },
    revealedOpacity: {
      label: {
        en: "Revealed Opacity",
      },
      type: "Number",
      section: "style",
      defaultValue: 1,
      min: 0,
      max: 1,
      step: 0.05,
      bindable: true,
    },
  },
  triggerEvents: [
    { name: 'animation-complete', label: { en: 'On Animation Complete' }, event: { value: '' } },
  ],
  actions: [
    { name: 'restart-animation', label: { en: 'Restart Animation' } },
  ],
};
