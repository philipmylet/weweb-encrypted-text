<template>
  <div class="encrypted-text-wrapper">
    <span
      ref="encryptedTextRef"
      class="encrypted-text"
      :class="content?.className"
      :style="computedStyles"
      :aria-label="content?.text"
      role="text"
    >
      <span
        v-for="(char, index) in textChars"
        :key="index"
        :class="{
          [content?.encryptedClassName || 'encrypted']: !isCharRevealed(index),
          [content?.revealedClassName || 'revealed']: isCharRevealed(index),
          'space-char': char === ' '
        }"
        :style="getCharStyle(index)"
      >
        <span v-if="char === ' '">&nbsp;</span>
        <template v-else>{{ displayChar(char, index) }}</template>
      </span>
    </span>
    
    <!-- Debug information -->
    <div v-if="content?.debugMode" class="debug-info">
      <div><strong>Text:</strong> "{{ content?.text || '' }}"</div>
      <div><strong>Text with visible spaces:</strong> "{{ (content?.text || '').replace(/ /g, '␣') }}"</div>
      <div><strong>Text Length:</strong> {{ textChars.length }}</div>
      <div><strong>Revealed:</strong> {{ revealCount }} / {{ textChars.length }}</div>
      <div><strong>Animation Active:</strong> {{ isInView && animationFrameId !== null }}</div>
      <button @click="restartAnimation" class="debug-button">Restart Animation</button>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';

// Default character set for the gibberish effect
const DEFAULT_CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}[];:,.<>/?";

// Generate a random character from the charset
function generateRandomCharacter(charset) {
  const index = Math.floor(Math.random() * charset.length);
  return charset.charAt(index);
}

// Generate gibberish text while preserving spaces
function generateGibberishPreservingSpaces(original, charset) {
  if (!original) return "";
  
  // Ensure original is a string
  const text = String(original);
  let result = "";
  
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    // Preserve spaces and special whitespace characters
    if (ch === " " || ch === "\n" || ch === "\t" || ch === "\r") {
      result += ch;
      console.log('Preserved space at index', i);
    } else {
      result += generateRandomCharacter(charset);
    }
  }
  
  return result;
}

export default {
  props: {
    uid: { type: String, required: true },
    content: { type: Object, required: true },
    /* wwEditor:start */
    wwEditorState: { type: Object, required: true },
    /* wwEditor:end */
  },
  setup(props, { emit }) {
    // Register action handlers
    const wwLib = window.wwLib;
    if (wwLib && wwLib.wwElementActions) {
      wwLib.wwElementActions.register(props.uid, 'restart-animation', () => {
        restartAnimation();
      });
    }
    // Refs for animation and state
    const encryptedTextRef = ref(null);
    const isInView = ref(false);
    const revealCount = ref(0);
    const animationFrameId = ref(null);
    const startTime = ref(0);
    const lastFlipTime = ref(0);
    const scrambleChars = ref([]);
    
    // Observer for detecting when element is in view
    let observer = null;
    
    // Computed properties
    const textChars = computed(() => {
      // Get text and ensure it's a string
      const text = props.content?.text || "";
      // Split the text into characters, preserving spaces
      return text.split("");
    });
    
    // Computed styles for the component
    const computedStyles = computed(() => ({
      color: props.content?.textColor || 'inherit',
      fontSize: props.content?.fontSize || 'inherit',
      fontWeight: props.content?.fontWeight || 'inherit',
    }));
    
    // Check if a character should be revealed
    const isCharRevealed = (index) => {
      return index < revealCount.value;
    };
    
    // Get the display character (either revealed or scrambled)
    const displayChar = (char, index) => {
      const isRevealed = isCharRevealed(index);
      
      // Always return the actual character if it's revealed
      if (isRevealed) {
        return char;
      }
      
      // Space characters are handled separately in the template
      if (char === " ") {
        return " ";
      }
      
      const charset = props.content?.charset || DEFAULT_CHARSET;
      return scrambleChars.value[index] || generateRandomCharacter(charset);
    };
    
    // Get style for a character based on whether it's revealed or encrypted
    const getCharStyle = (index) => {
      const isRevealed = isCharRevealed(index);
      
      if (isRevealed) {
        return {
          opacity: props.content?.revealedOpacity !== undefined ? props.content.revealedOpacity : 1,
          color: props.content?.revealedColor || 'inherit'
        };
      } else {
        return {
          opacity: props.content?.encryptedOpacity !== undefined ? props.content.encryptedOpacity : 0.85,
          color: props.content?.encryptedColor || 'inherit'
        };
      }
    };
    
    // Restart animation (can be called externally)
    const restartAnimation = () => {
      // Cancel existing animation if running
      if (animationFrameId.value !== null) {
        cancelAnimationFrame(animationFrameId.value);
        animationFrameId.value = null;
      }
      
      // Force isInView to true
      isInView.value = true;
      
      // Initialize a new animation
      initAnimation();
    };
    
    // Initialize the animation
    const initAnimation = () => {
      const text = props.content?.text || "";
      const charset = props.content?.charset || DEFAULT_CHARSET;
      
      // Reset state for a fresh animation
      const initial = generateGibberishPreservingSpaces(text, charset);
      scrambleChars.value = initial.split("");
      
      // Log for debugging
      if (props.content?.debugMode) {
        console.log('Text:', text);
        console.log('Initial scramble:', initial);
        console.log('Scramble chars:', scrambleChars.value);
      }
      
      startTime.value = performance.now();
      lastFlipTime.value = startTime.value;
      revealCount.value = 0;
      
      // Start the animation loop
      animationFrameId.value = requestAnimationFrame(updateAnimation);
    };
    
    // Animation update function
    const updateAnimation = (now) => {
      const text = props.content?.text || "";
      const revealDelayMs = props.content?.revealDelayMs || 50;
      const flipDelayMs = props.content?.flipDelayMs || 50;
      const charset = props.content?.charset || DEFAULT_CHARSET;
      
      const elapsedMs = now - startTime.value;
      const totalLength = text.length;
      const currentRevealCount = Math.min(
        totalLength,
        Math.floor(elapsedMs / Math.max(1, revealDelayMs))
      );
      
      // Check if animation just completed
      const wasComplete = revealCount.value >= totalLength;
      revealCount.value = currentRevealCount;
      const isNowComplete = currentRevealCount >= totalLength;
      
      // Emit animation-complete event when animation finishes
      if (!wasComplete && isNowComplete) {
        emit('trigger-event', {
          name: 'animation-complete',
          event: { value: text }
        });
      }
      
      if (isNowComplete) {
        return;
      }
      
      // Re-randomize unrevealed scramble characters on an interval
      const timeSinceLastFlip = now - lastFlipTime.value;
      if (timeSinceLastFlip >= Math.max(0, flipDelayMs)) {
        for (let index = 0; index < totalLength; index++) {
          if (index >= currentRevealCount) {
            const char = text[index];
            // Always preserve spaces and whitespace characters
            if (char === " " || char === "\n" || char === "\t" || char === "\r") {
              scrambleChars.value[index] = char;
            } else {
              scrambleChars.value[index] = generateRandomCharacter(charset);
            }
          }
        }
        lastFlipTime.value = now;
      }
      
      animationFrameId.value = requestAnimationFrame(updateAnimation);
    };
    
    // Setup intersection observer to detect when element is in view
    const setupIntersectionObserver = () => {
      if (typeof IntersectionObserver === 'undefined') {
        // Fallback if IntersectionObserver is not available
        isInView.value = true;
        initAnimation();
        return;
      }
      
      observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          isInView.value = true;
          initAnimation();
          observer.disconnect();
        }
      }, { threshold: 0.1 });
      
      if (encryptedTextRef.value) {
        observer.observe(encryptedTextRef.value);
      }
    };
    
    // Watch for changes in text or animation settings
    watch(
      () => [
        props.content?.text,
        props.content?.revealDelayMs,
        props.content?.charset,
        props.content?.flipDelayMs,
        props.content?.textColor,
        props.content?.fontSize,
        props.content?.fontWeight,
        props.content?.className,
        props.content?.encryptedClassName,
        props.content?.encryptedColor,
        props.content?.encryptedOpacity,
        props.content?.revealedClassName,
        props.content?.revealedColor,
        props.content?.revealedOpacity
      ],
      () => {
        // Cancel existing animation
        if (animationFrameId.value !== null) {
          cancelAnimationFrame(animationFrameId.value);
          animationFrameId.value = null;
        }
        
        // Restart animation if in view
        if (isInView.value) {
          initAnimation();
        }
      },
      { deep: true }
    );
    
    // Lifecycle hooks
    onMounted(() => {
      setupIntersectionObserver();
    });
    
    onBeforeUnmount(() => {
      // Clean up
      if (observer) {
        observer.disconnect();
      }
      
      if (animationFrameId.value !== null) {
        cancelAnimationFrame(animationFrameId.value);
      }
    });
    
    return {
      encryptedTextRef,
      textChars,
      computedStyles,
      isCharRevealed,
      displayChar,
      getCharStyle,
      restartAnimation
    };
  }
};
</script>

<style lang="scss" scoped>
.encrypted-text-wrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.encrypted-text {
  display: inline-block;
  font-family: inherit;
  line-height: inherit;
  white-space: pre-wrap; /* Preserve whitespace */
  
  span {
    display: inline-block;
    transition: all 0.2s ease;
  }
  
  .space-char {
    display: inline-block;
    width: 0.4em; /* Ensure space has width */
    min-width: 0.4em;
  }
  
  .encrypted {
    opacity: 0.85;
    color: inherit;
  }
  
  .revealed {
    opacity: 1;
    color: inherit;
  }
}

.debug-info {
  margin-top: 10px;
  padding: 10px;
  background-color: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-family: monospace;
  font-size: 12px;
  line-height: 1.5;
  
  div {
    margin-bottom: 5px;
  }
  
  .debug-button {
    margin-top: 5px;
    padding: 5px 10px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    
    &:hover {
      background-color: #0069d9;
    }
  }
}
</style>
