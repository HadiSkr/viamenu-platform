<template>
            <div class="pos class-1" id="pos"> 
              
                <PosAppHeader /> 
    <body class="pos class-1" id="takeaway">
            <!-- header -->
            <!-- main box -->
            <div class="main_box">
                <div class="left_panel">
                    <div class="header">
                        <div class="">ALL BILLS</div>
                        <div class="d-flex flex-row justify-content-center p-1">
                            <input type="checkbox" class="toggle-button"> <span class="showpaidtxt">SHOW PAID</span>
                        </div>
                    </div>
                    <div class="cards-container d-flex flex-row flex-wrap ">
                        <div class="delivery-cards p-2" v-for="order in deliveryOrders" :key="order.id">
                            <!-- Scrollable content within each card -->
                            <div class="card-scrollable-content" @click="navigateToPos(order.id)">
                                <div class="symbol"></div>
                                <div class="order-no">
                                    <span class="light">Order #: </span>
                                    <span class="order-id heavy">{{ order.id }}</span>
                                </div>
                                <div class="customer d-flex flex-column align-items-center mt-2">
                                    <span class="light">Area: </span>
                                    <span class="customer-name heavy">{{ order.area }}</span>
                                </div>
                                <div class="amount mt-2">
                                    <span class="light">Amount: </span>
                                    <span class="amount-value heavy">{{ order.totalPay }} AED</span>
                                </div>
                                <div class="driver d-flex flex-column align-items-center mt-2">
                                    <span class="light">Address: </span>
                                    <span class="customer-name heavy">{{ order.build }}, Floor {{ order.floor }}, Flat {{ order.flat }}</span>
                                </div>
                                <div class="opencard mt-1">
                                    <span>OPEN</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="right_panel">
                    <div class="right right1 d-flex flex-column justify-content-center align-items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="66" height="39" viewBox="0 0 66 39" fill="none">
                            <rect width="66" height="39" fill="url(#pattern0)"/>
                            <defs>
                            <pattern id="pattern0" patternContentUnits="objectBoundingBox" width="1" height="1">
                            <use xlink:href="#image0_2_63" transform="translate(0 -0.358974) scale(0.00195312 0.00330529)"/>
                            </pattern>
                            <image id="image0_2_63" width="512" height="512" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyFpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNS1jMDE0IDc5LjE1MTQ4MSwgMjAxMy8wMy8xMy0xMjowOToxNSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIChXaW5kb3dzKSIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDo0Q0NDRTdENDA4QkYxMUVEQTkyRkMyNjdDNzJBREU4NiIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDo0Q0NDRTdENTA4QkYxMUVEQTkyRkMyNjdDNzJBREU4NiI+IDx4bXBNTTpEZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjRDQ0NFN0QyMDhCRjExRURBOTJGQzI2N0M3MkFERTg2IiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjRDQ0NFN0QzMDhCRjExRURBOTJGQzI2N0M3MkFERTg2Ii8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBtZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+yynrpwAADkVJREFUeNrs3Wty2zYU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"/>
                            </defs>
                        </svg>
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
                        <svg xmlns="http://www.w3.org/2000/svg" class="dollarsign" width="27" height="48" viewBox="0 0 320 512"><!--! Font Awesome Free 6.1.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2022 Fonticons, Inc. --><path d="M160 0C177.7 0 192 14.33 192 32V67.68C193.6 67.89 195.1 68.12 196.7 68.35C207.3 69.93 238.9 75.02 251.9 78.31C268.1 82.65 279.4 100.1 275 117.2C270.7 134.3 253.3 144.7 236.1 140.4C226.8 137.1 198.5 133.3 187.3 131.7C155.2 126.9 127.7 129.3 108.8 136.5C90.52 143.5 82.93 153.4 80.92 164.5C78.98 175.2 80.45 181.3 82.21 185.1C84.1 189.1 87.79 193.6 95.14 198.5C111.4 209.2 136.2 216.4 168.4 225.1L171.2 225.9C199.6 233.6 234.4 243.1 260.2 260.2C274.3 269.6 287.6 282.3 295.8 299.9C304.1 317.7 305.9 337.7 302.1 358.1C295.1 397 268.1 422.4 236.4 435.6C222.8 441.2 207.8 444.8 192 446.6V480C192 497.7 177.7 512 160 512C142.3 512 128 497.7 128 480V445.1C127.6 445.1 127.1 444.1 126.7 444.9L126.5 444.9C102.2 441.1 62.07 430.6 35 418.6C18.85 411.4 11.58 392.5 18.76 376.3C25.94 360.2 44.85 352.9 60.1 360.1C81.9 369.4 116.3 378.5 136.2 381.6C168.2 386.4 194.5 383.6 212.3 376.4C229.2 369.5 236.9 359.5 239.1 347.5C241 336.8 239.6 330.7 237.8 326.9C235.9 322.9 232.2 318.4 224.9 313.5C208.6 302.8 183.8 295.6 151.6 286.9L148.8 286.1C120.4 278.4 85.58 268.9 59.76 251.8C45.65 242.4 32.43 229.7 24.22 212.1C15.89 194.3 14.08 174.3 17.95 153C25.03 114.1 53.05 89.29 85.96 76.73C98.98 71.76 113.1 68.49 128 66.73V32C128 14.33 142.3 0 160 0V0z"/></svg>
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
    </div> 
</template>

<script>
export default {
    data() {
        return {
            deliveryOrders: []
        }
    },
    mounted() {
        this.fetchDeliveryOrders();
    },
    methods: {
        navigateToPos(orderId) {
             if (!this.$hasPermission('edit orders')){
        this.$toast.error('Not Permitted');
        return;
    }
      this.$router.push({ name: "PosComponent" , params: { orderId: orderId}});
    },
        async fetchDeliveryOrders() {
            try {
                this.$root.isLoading = true; 
          this.loading = true;
                const token = localStorage.getItem('authToken'); 

                const response = await fetch(`${this.$BASE_API_URL}/api/orders/types?types=1`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
          });
                const data = await response.json();
                if (data.status) {
                    this.deliveryOrders = data.data;
                }
            } catch (error) {
                console.error('Error fetching delivery orders:', error);
            }
            finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
        }
    }
}
</script>


<style scoped>
.delivery-cards {
    width: 250px; 
    height: 300px; 
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    margin: 10px;
    overflow: hidden; 
    display: flex;
    flex-direction: column;
}

.card-scrollable-content {
    flex: 1;
    overflow-y: auto;
    padding: 12px;
    display: flex;
    flex-direction: column;
    min-height: 100%;
    justify-content: space-around;
    overflow-x: hidden;
}

.card-scrollable-content::-webkit-scrollbar {
    width: 6px;
}

.card-scrollable-content::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 3px;
}

.card-scrollable-content::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 3px;
}

.card-scrollable-content::-webkit-scrollbar-thumb:hover {
    background: #555;
}

.order-no, .customer, .amount, .driver {
    width: 100%;
    text-align: center;
}

.opencard {
    background: #4CAF50;
    color: white;
    padding: 6px 12px;
    border-radius: 4px;
    font-weight: bold;
    margin-top: 8px;
    text-align: center;
}

.heavy {
    font-weight: 600;
}

.light {
    color: #666;
    font-size: 0.9em;
}

.cards-container {
    display: flex;
    flex-wrap: wrap;
    padding: 10px;
}
</style>