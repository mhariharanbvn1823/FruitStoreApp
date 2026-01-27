sap.ui.define(["myFirstProject/controller/baseController",
                "sap/ui/core/routing/History",
                "sap/ui/core/Fragment",
                "sap/m/MessageToast"
],
    function(oBaseController,History,Fragment,MessageToast){
        
        return oBaseController.extend("myFirstProject.controller.myCartPage",{

            onInit : function(){
                this.oRouter =this.getOwnerComponent().getRouter();
                this.oRouter.getRoute("myCart").attachMatched(this.makeCartView,this);
                // this.getView().byId("idCartList").destroyItems();
                
            },

            onAfterRendering:function(){
                debugger;
                if(this.getView().byId("idCartList").getItems().length === 0 ){
                    this.getView().byId("idPayment").setEnabled(false);
                }
                else{
                    this.getView().byId("idPayment").setEnabled(true);
                }
            },

            makeCartView : function(oEvent){
                if(this.getView().byId("idCartList").getItems().length === 0 ){
                    this.getView().byId("idPayment").setEnabled(false);
                }
                else{
                    this.getView().byId("idPayment").setEnabled(true);
                }
            },
            onExitCartView:function(){
            //    this.getView().byId("idCartList").destroyItems();
                var oHistory = History.getInstance();
        
                if(oHistory.getPreviousHash()){
                    window.history.go(-1);
                }
                else{
                    this.oRouter.navTo("homePage");
                };

                // this.oRouter.navTo("detail",{id})
            },
            priceTotal : function(myProduct){
                var iTotal = 0;
                var oModel = this.getOwnerComponent().getModel();
                Object.entries(myProduct).forEach(([key,value])=>{
                    iTotal +=  value.Qty * value.price;
                });

                oModel.setProperty("/Total",iTotal);
            },
            onDeleteItem:function(oEvent){
                var sToDeleteId = oEvent.getParameter("listItem").sId;
                var oList = oEvent.getSource().getItems();
                var oTempArr = [];
                debugger;
                var oModel = this.getOwnerComponent().getModel();
                var myProduct = oModel.getProperty("/cartItems");
                oList.forEach((element,i) => {
                    if(element.sId === sToDeleteId ){
                        // oEvent.getSource().removeItem(element);
                        
                        myProduct.splice(i,1);
                // oModel.resetProperty("/cartItems");
                    }
                });
                             oModel.setProperty("/cartItems",myProduct);
                debugger;
                if(oEvent.getSource().getItems().length === 0){
                    this.getView().byId("idPayment").setEnabled(false);
                }
                else{
                    this.getView().byId("idPayment").setEnabled(true);
                };

                this.priceTotal(myProduct);

                
            },
            updFooter:function(oEvent){
                //                 if(!oEvent.getSource().getItems()){
                //     this.getView().byId("idPayment").setEnabled(false);
                // }
                // else{
                //     this.getView().byId("idPayment").setEnabled(true);
                // }
            },
            oPaymentSection : null,

            doPayment : function(){
                this.openTab()
            },

            openTab :  async function()
            {
                if (!this.oPaymentSection){
                    var oFragment =  await Fragment.load({
                        id : "idPaymentFrag",
                        name :"myFirstProject.view.paymentSection",
                        type : "XML",
                        controller : this});
                    this.oPaymentSection = oFragment;
                }
                this.getView().addDependent(this.oPaymentSection);
                this.oPaymentSection.open();
            },

            closePayment : function(){
                this.oPaymentSection.close();
            },
            wizStep1 : function(oEvent){
                var oWiz = oEvent.getSource().getParent();
                oWiz.setValidated(true);
            },

            onValidate : function(oEvent){
                debugger;
                var owiz = oEvent.getSource().getParent();
                if( owiz.getTitle() === "Billing Address"){
                    var oModel = this.getOwnerComponent().getModel();
                    var oAdd = oModel.getProperty("/payDetail/billTo");
                     for (const [key, value] of Object.entries(oAdd)){
                        if(!value){
                            return false;
                        }
                    };

                    oModel.setProperty("/wizStep/1", true);

                }
                else if( owiz.getTitle() === "Shipping Address"){

                     var oModel = this.getOwnerComponent().getModel();
                    var oAdd = oModel.getProperty("/payDetail/shipTo");
                    debugger;
                     for (const [key, value] of Object.entries(oAdd)) {
                        if(!value){
                            return false;
                        }
                    };

                    oModel.setProperty("/wizStep/2", true);

                }
            },
            onAddCopy: function(oEvent){
                var oModel = this.getOwnerComponent().getModel();
                var bVal = oEvent.getParameter("state")
                /*  It makes sense , validation already happen , directly proceed to next step*/
                if(bVal){
                var oAdd = oModel.getProperty("/payDetail/billTo");
                oModel.setProperty("/payDetail/shipTo" , oAdd);
                oModel.setProperty("/wizStep/2", true);
                }
                else{
                    oModel.setProperty("/wizStep/2", false);
                }
            },

            goNextStep : function(oEvent){
                MessageToast.show("Your Order is Successfully Placed");
                var oModel = this.getOwnerComponent().getModel();
                var myProduct = oModel.getProperty("/cartItems");
                myProduct.splice(0,myProduct.length);         // refresh the cart 
                oModel.setProperty("/cartItems",myProduct);
                this.priceTotal(myProduct);
                
                this.getView().byId("idPayment").setEnabled(false);    // disable the Payment button

                this.oPaymentSection.close();
            }


        })
    }
)