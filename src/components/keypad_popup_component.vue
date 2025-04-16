<template>
  <div id="keypad" class="modal fade" tabindex="-1" role="dialog" aria-labelledby="keypad" aria-hidden="true">
    <div class="modal-dialog" role="document">
      <div class="modal-content">
        <div class="modal-body1">
          <div class="keyboard">
            <!-- First Row -->
            <div class="keyboard__row">
              <div class="key--letter" @click="insertChar('Q')">Q</div>
              <div class="key--letter" @click="insertChar('W')">W</div>
              <div class="key--letter" @click="insertChar('E')">E</div>
              <div class="key--letter" @click="insertChar('R')">R</div>
              <div class="key--letter" @click="insertChar('T')">T</div>
              <div class="key--letter" @click="insertChar('Y')">Y</div>
              <div class="key--letter" @click="insertChar('U')">U</div>
              <div class="key--letter" @click="insertChar('I')">I</div>
              <div class="key--letter" @click="insertChar('O')">O</div>
              <div class="key--letter" @click="insertChar('P')">P</div>
              <div class="key--letter"></div>
              <div class="key--letter"></div>
              <div class="key--letter" @click="backspace()">
                <svg style="stroke: white; fill:none;height:36px; width:23px; stroke-width:18px;" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                  <path d="M576 384C576 419.3 547.3 448 512 448H205.3C188.3 448 172 441.3 160 429.3L9.372 278.6C3.371 272.6 0 264.5 0 256C0 247.5 3.372 239.4 9.372 233.4L160 82.75C172 70.74 188.3 64 205.3 64H512C547.3 64 576 92.65 576 128V384zM271 208.1L318.1 256L271 303C261.7 312.4 261.7 327.6 271 336.1C280.4 346.3 295.6 346.3 304.1 336.1L352 289.9L399 336.1C408.4 346.3 423.6 346.3 432.1 336.1C442.3 327.6 442.3 312.4 432.1 303L385.9 256L432.1 208.1C442.3 199.6 442.3 184.4 432.1 175C423.6 165.7 408.4 165.7 399 175L352 222.1L304.1 175C295.6 165.7 280.4 165.7 271 175C261.7 184.4 261.7 199.6 271 208.1V208.1z"/>
                </svg>
              </div>
            </div>

            <!-- Second Row -->
            <div class="keyboard__row">
              <div class="key--letter" @click="insertChar('A')">A</div>
              <div class="key--letter" @click="insertChar('S')">S</div>
              <div class="key--letter" @click="insertChar('D')">D</div>
              <div class="key--letter" @click="insertChar('F')">F</div>
              <div class="key--letter" @click="insertChar('G')">G</div>
              <div class="key--letter" @click="insertChar('H')">H</div>
              <div class="key--letter" @click="insertChar('J')">J</div>
              <div class="key--letter" @click="insertChar('K')">K</div>
              <div class="key--letter" @click="insertChar('L')">L</div>
              <div class="key--letter"></div>
              <div class="key--letter"></div>
              <div class="key--bottom-right key--word key--w3" @click="handleEnter">
      <span>enter</span>
    </div>
            </div>

            <!-- Third Row -->
            <div class="keyboard__row">
              <div class="key--letter" @click="toggleShift">
                <span>shift</span>
              </div>
              <div class="key--letter" @click="insertChar(shiftActive ? 'Z' : 'z')">Z</div>
              <div class="key--letter" @click="insertChar(shiftActive ? 'X' : 'x')">X</div>
              <div class="key--letter" @click="insertChar(shiftActive ? 'C' : 'c')">C</div>
              <div class="key--letter" @click="insertChar(shiftActive ? 'V' : 'v')">V</div>
              <div class="key--letter" @click="insertChar(shiftActive ? 'B' : 'b')">B</div>
              <div class="key--letter" @click="insertChar(shiftActive ? 'N' : 'n')">N</div>
              <div class="key--letter" @click="insertChar(shiftActive ? 'M' : 'm')">M</div>
              <div class="key--letter" @click="insertChar(',')">,</div>
              <div class="key--letter" @click="insertChar('.')">.</div>
              <div class="key--letter" @click="insertChar('/')">/</div>
              <div class="key--bottom-right key--word key--w4" @click="toggleShift">
                <span>shift</span>
              </div>
            </div>

            <!-- Fourth Row -->
            <div class="keyboard__row keyboard__row--h3">
              <div class="key--letter key--word key--w2" @click="toggleSymbols">
                <span>&123</span>
              </div>
              <div class="key--letter key--word key--w3">
                <span>control</span>
              </div>
              <div class="key--double key--right key--space" @click="insertChar(' ')">
                &nbsp;
              </div>
              <div class="key--letter key--word key--w3" @click="insertChar('\'')">
                <span>'</span>
              </div>
              <div class="key--letter key--word key--w3" @click="insertChar(':-)')">
                <span>:-)</span>
              </div>
              <div class="key--letter key--word key--w5">
                <span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  emits: ['update:value', 'cancel', 'enter-pressed'],
  name: 'KeypadComponent',
  props: {
    targetInput: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      localTargetInput: this.targetInput,
      shiftActive: false,
      symbolsActive: false
    }
  },
  methods: {
    handleEnter() {
  this.$emit('update:value', this.localTargetInput.value); 
  this.$emit('cancel'); 
},
    setTargetInput(input) {
      this.localTargetInput = input;
    },
    insertChar(char) {
      if (!this.localTargetInput) return;
      
      const input = this.localTargetInput;
      const currentPos = input.selectionStart;
      const currentValue = input.value;
      
      input.value = currentValue.substring(0, currentPos) + char + currentValue.substring(currentPos);
      input.selectionStart = input.selectionEnd = currentPos + char.length;
      input.dispatchEvent(new Event('input'));
      
      // Auto-disable shift after one character if active
      if (this.shiftActive && char.length === 1 && /[a-zA-Z]/.test(char)) {
        this.shiftActive = false;
      }
    },
    backspace() {
      if (!this.localTargetInput) return;
      
      const input = this.localTargetInput;
      const currentPos = input.selectionStart;
      const currentValue = input.value;
      
      if (currentPos > 0) {
        input.value = currentValue.substring(0, currentPos - 1) + currentValue.substring(currentPos);
        input.selectionStart = input.selectionEnd = currentPos - 1;
        input.dispatchEvent(new Event('input'));
      }
    },
    toggleShift() {
      this.shiftActive = !this.shiftActive;
    },
    toggleSymbols() {
      this.symbolsActive = !this.symbolsActive;
      // You would implement symbol switching logic here
    }
  }
}
</script>
