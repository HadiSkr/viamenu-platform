<template>
  <body class="class-1" id="dinein">
    <!-- header -->
    <PosAppHeader />

    <!-- main box -->
    <div class="main_box">
      <div class="left_panel dineintables ml-4">
        <div class="d-flex flex-column w-100">
          <!-- Split Invoice Section -->
          <div class="split-invoice-container p-3">
            <h4>Split Invoice</h4>
            
            <div class="split-options mb-3">
              <label class="mr-3">
                <input type="radio" v-model="splitType" value="equal"> Equal Split
              </label>
              <label>
                <input type="radio" v-model="splitType" value="unequal"> Unequal Split
              </label>
            </div>
            
            <div class="form-group mb-3">
              <label>Number of Splits:</label>
              <input type="number" v-model="numSplits" min="2" class="form-control">
            </div>
            
            <button @click="generateSplit" class="btn btn-primary mb-3">Generate Split</button>
            
            <!-- Equal Split Preview -->
            <div v-if="splitPreview.equal" class="split-preview">
              <div v-for="(split, index) in splitPreview.splits" :key="index" class="split-group mb-4">
                <h5>Split {{ index + 1 }}</h5>
                <table class="table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Quantity</th>
                      <th>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="item in split.items" :key="item.id">
                      <td>{{ item.name }}</td>
                      <td>{{ item.quantity }}</td>
                      <td>{{ item.price }}</td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colspan="2"><strong>Subtotal:</strong></td>
                      <td>{{ split.subtotal }}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
            
            <!-- Unequal Split Preview -->
            <div v-if="splitPreview.unequal" class="split-preview">
              <div v-for="(split, index) in splitPreview.splits" :key="index" class="split-group mb-4">
                <h5>Split {{ index + 1 }}</h5>
                <table class="table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Quantity</th>
                      <th>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="item in split.items" :key="item.id">
                      <td>{{ item.name }}</td>
                      <td>
                        <input 
                          type="number" 
                          v-model="item.quantity" 
                          min="0" 
                          :max="item.maxQuantity"
                          class="form-control form-control-sm"
                          @change="updateUnequalSplit"
                        >
                      </td>
                      <td>{{ (item.price * item.quantity).toFixed(2) }}</td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colspan="2"><strong>Subtotal:</strong></td>
                      <td>{{ split.subtotal }}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
            
            <button 
              v-if="splitPreview.show" 
              @click="confirmSplit" 
              class="btn btn-success mt-2"
              :disabled="!canConfirmSplit"
            >
              Confirm Split
            </button>
          </div>
        </div>
      </div>
      
       <div class="right_panel">
          <div class="right right1 d-flex flex-column justify-content-center align-items-center">
                            <image id="image0_2_63" width="512" height="512" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyFpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNS1jMDE0IDc5LjE1MTQ4MSwgMjAxMy8wMy8xMy0xMjowOToxNSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIChXaW5kb3dzKSIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDo0Q0NDRTdENDA4QkYxMUVEQTkyRkMyNjdDNzJBREU4NiIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDo0Q0NDRTdENTA4QkYxMUVEQTkyRkMyNjdDNzJBREU4NiI+IDx4bXBNTTpEZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjRDQ0NFN0QyMDhCRjExRURBOTJGQzI2N0M3MkFERTg2IiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjRDQ0NFN0QzMDhCRjExRURBOTJGQzI2N0M3MkFERTg2Ii8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBtZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+yynrpwAADkVJREFUeNrs3Wty2zYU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"/>
            <div class="txt">Dine in</div>
          </div>
          <div class="right right2 d-flex flex-column justify-content-center align-items-center">
            <img class=""  src="../assets/Takeaway 1.png" alt="Takeaway"> 
            <div class="txt">Takeaway</div>
          </div>
          <div class="right right3 d-flex flex-column justify-content-center align-items-center">
            <img class=""  src="../assets/Delivery 1.png" alt="Delivery">
            <div class="txt">Delivery</div>
          </div>
          <div class="right right7 d-flex flex-column justify-content-center align-items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="dollarsign" width="27" height="48" viewBox="0 0 320 512">
              <path d="M160 0C177.7 0 192 14.33 192 32V67.68C193.6 67.89 195.1 68.12 196.7 68.35C207.3 69.93 238.9 75.02 251.9 78.31C268.1 82.65 279.4 100.1 275 117.2C270.7 134.3 253.3 144.7 236.1 140.4C226.8 137.1 198.5 133.3 187.3 131.7C155.2 126.9 127.7 129.3 108.8 136.5C90.52 143.5 82.93 153.4 80.92 164.5C78.98 175.2 80.45 181.3 82.21 185.1C84.1 189.1 87.79 193.6 95.14 198.5C111.4 209.2 136.2 216.4 168.4 225.1L171.2 225.9C199.6 233.6 234.4 243.1 260.2 260.2C274.3 269.6 287.6 282.3 295.8 299.9C304.1 317.7 305.9 337.7 302.1 358.1C295.1 397 268.1 422.4 236.4 435.6C222.8 441.2 207.8 444.8 192 446.6V480C192 497.7 177.7 512 160 512C142.3 512 128 497.7 128 480V445.1C127.6 445.1 127.1 444.1 126.7 444.9L126.5 444.9C102.2 441.1 62.07 430.6 35 418.6C18.85 411.4 11.58 392.5 18.76 376.3C25.94 360.2 44.85 352.9 60.1 360.1C81.9 369.4 116.3 378.5 136.2 381.6C168.2 386.4 194.5 383.6 212.3 376.4C229.2 369.5 236.9 359.5 239.1 347.5C241 336.8 239.6 330.7 237.8 326.9C235.9 322.9 232.2 318.4 224.9 313.5C208.6 302.8 183.8 295.6 151.6 286.9L148.8 286.1C120.4 278.4 85.58 268.9 59.76 251.8C45.65 242.4 32.43 229.7 24.22 212.1C15.89 194.3 14.08 174.3 17.95 153C25.03 114.1 53.05 89.29 85.96 76.73C98.98 71.76 113.1 68.49 128 66.73V32C128 14.33 142.3 0 160 0V0z"/>
            </svg>
            <div class="txt">Pay</div>
          </div>
          <div class="right right4 d-flex flex-column justify-content-center align-items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 52 52" fill="none">
              <path d="M35.8214 33.1429H51V3.67857C51 2.1942 49.8058 1 48.3214 1H3.67857C2.1942 1 1 2.1942 1 3.67857V48.3214C1 49.8058 2.1942 51 3.67857 51H33.1429V35.8214C33.1429 34.3482 34.3482 33.1429 35.8214 33.1429ZM50.2188 39.2813L39.2813 50.2188C38.779 50.721 38.0982 51 37.3839 51H36.7143V36.7143H51V37.3951C51 38.0982 50.721 38.779 50.2188 39.2813Z" stroke="white" stroke-width="2"/>
            </svg>
            <div class="txt">NOTES</div>
          </div>
          <div class="right right5 d-flex flex-column justify-content-center align-items-center">
            <img class=""  src="../assets/power-off 1.png" alt="log out">
            <div class="txt txt1">Logout</div>
          </div>
          <div class="right right6 d-flex flex-column justify-content-center align-items-center">
            <img class=""  src="../assets/ClosePOS 1.png" alt="END SESSION">
            <div class="txt txt1">END SESSION</div>
          </div>
        </div>
    </div>
  </body>
</template>

<script>
export default {
  data() {
    return {
      orders: [],
      menuVisible: false,
      totalTables: 0,
      availableTables: 0,
      busyTables: 0,
      mainOrderId: 0,
      mainTableId: 0,
      reservedTables: 0,
      splitType: 'equal',
      numSplits: 2,
      splitPreview: {
        equal: false,
        unequal: false,
        splits: [],
        show: false
      },
      orderItems: []
    }
  },
  computed: {
    canConfirmSplit() {
      if (this.splitType === 'equal') return true;
      
      // For unequal split, check that all quantities are valid
      return this.splitPreview.splits.every(split => {
        return split.items.every(item => {
          return item.quantity >= 0 && item.quantity <= item.maxQuantity;
        });
      });
    }
  },
  methods: {
    toggleMenu() {
      this.menuVisible = !this.menuVisible;
    },
    gotohome() {
      // Navigation logic
    },
    navigateToPos(order) {
      if (!this.$hasPermission('edit orders')) {
        this.$toast.error('Not Permitted');
        return;
      }
      this.$router.push({ name: "PosComponent", params: { orderId: order.id, tableId: order.tableId } });
    },
    calculateTableStats() {
      this.totalTables = this.orders.length;
      this.availableTables = this.orders.filter(order => order.tablesold === 0).length;
      this.busyTables = this.orders.filter(order => order.tablesold === 1).length;
      this.reservedTables = 0; 
    },
    async fetchOrderDetails() {
      const token = localStorage.getItem('authToken');
      const headers = {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      };

      try {
        if (this.mainOrderId) {
          const orderResponse = await fetch(
            `${this.$BASE_API_URL}/api/orders/${this.mainOrderId}`,
            {
              method: 'GET',
              headers: headers,
            }
          );

          if (orderResponse.ok) {
            const orderData = await orderResponse.json();
            const order = orderData.data;
            
            this.orderItems = order.products.map(product => ({
              id: product.id,
              name: product.languages?.[0]?.name || `Product ${product.id}`, 
              price: parseFloat(product.pivot.price),
              quantity: product.pivot.count,
              maxQuantity: product.pivot.count, // For unequal split
              customizations: [], 
              note: product.pivot.note || ''
            }));
          } else {
            throw new Error('Failed to fetch order details');
          }
        }
      } catch (error) {
        console.error('API Error:', error);
        this.$toast.error('An error occurred while fetching order details');
      }
    },
    generateSplit() {
      if (this.numSplits < 2) {
        this.$toast.error('Number of splits must be at least 2');
        return;
      }

      this.splitPreview = {
        equal: this.splitType === 'equal',
        unequal: this.splitType === 'unequal',
        splits: [],
        show: true
      };

      if (this.splitType === 'equal') {
        // Create equal splits
        const pricePerSplit = this.orderItems.map(item => ({
          ...item,
          price: item.price / this.numSplits
        }));

        for (let i = 0; i < this.numSplits; i++) {
          this.splitPreview.splits.push({
            items: JSON.parse(JSON.stringify(pricePerSplit)),
            subtotal: this.calculateSubtotal(pricePerSplit)
          });
        }
      } else {
        // Create unequal splits - initialize with all quantities at 0
        for (let i = 0; i < this.numSplits; i++) {
          this.splitPreview.splits.push({
            items: this.orderItems.map(item => ({
              ...item,
              quantity: 0
            })),
            subtotal: 0
          });
        }
      }
    },
    updateUnequalSplit() {
      // Update subtotals when quantities change in unequal split
      this.splitPreview.splits.forEach(split => {
        split.subtotal = this.calculateSubtotal(split.items);
      });
    },
    calculateSubtotal(items) {
      return items.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
    },
    async confirmSplit() {
    this.$root.isLoading = true; 
      if (!this.canConfirmSplit) {
        this.$toast.error('Please ensure all quantities are valid');
        return;
      }

      const token = localStorage.getItem('authToken');
      const headers = {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      };

      try {
        const payload = {
          equalSplit: this.splitType === 'equal',
          numOrders: this.numSplits,
          splitDetails: []
        };

        if (this.splitType === 'equal') {
          // For equal split, each product is divided equally among all splits
          this.orderItems.forEach(product => {
            for (let i = 0; i < this.numSplits; i++) {
              payload.splitDetails.push({
                subOrderIndex: i + 1,
                productId: product.id,
                quantity: product.quantity / this.numSplits
              });
            }
          });
        } else {
          // For unequal split, use the quantities specified by the user
          this.splitPreview.splits.forEach((split, index) => {
            split.items.forEach(item => {
              if (item.quantity > 0) {
                payload.splitDetails.push({
                  subOrderIndex: index + 1,
                  productId: item.id,
                  quantity: item.quantity
                });
              }
            });
          });
        }

        const response = await fetch(
          `${this.$BASE_API_URL}/api/orders/split/${this.mainOrderId}`,
          {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(payload)
          }
        );

        if (response.ok) {
          this.$toast.success('Order split successfully');
          this.$router.push({ name: 'PosComponent' });
        } else {
          throw new Error('Failed to split order');
        }
      } catch (error) {
        console.error('API Error:', error);
        this.$toast.error('An error occurred while splitting the order');
      }
       finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
    }
  },
  async created() {
    this.mainOrderId = this.$route.params.orderId;
    await this.fetchOrderDetails();
  }
}
</script>

<style>
.split-invoice-container {
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.split-options {
  display: flex;
  align-items: center;
}

.split-preview {
  max-height: 400px;
  overflow-y: auto;
  border: 1px solid #ddd;
  padding: 10px;
  border-radius: 4px;
}

.split-group {
  padding: 15px;
  border-radius: 5px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.table-cards {
  margin: 5px;
  border-radius: 8px;
  color: white;
  text-align: center;
  cursor: pointer;
}

.form-control {
  display: block;
  /* width: fit-content !important; */
  padding: 0.375rem 0.75rem;
  font-size: 1rem;
  line-height: 1.5;
  color: #495057;
  background-clip: padding-box;
  border: 1px solid #ced4da;
  border-radius: 0.25rem;
  transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}




</style>