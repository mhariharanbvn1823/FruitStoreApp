sap.ui.define(["myFirstProject/controller/baseController",
                "sap/ui/model/Filter",
                "sap/ui/model/FilterOperator"],

    function(oBaseController,Filter,FilterOperator){
        
        return oBaseController.extend("myFirstProject.controller.masterPage",{
            onInit : function(){
                    // debugger;
                    oBaseController.prototype.onInit.apply(this, arguments);
                    this.oRouter = this.getOwnerComponent().getRouter();

                    this.oRouter.getRoute("detail").attachMatched(this.routerCall,this);
                    
            },
            routerCall:function(oEvents){
                // debugger;
                var sPath = oEvents.getParameter("arguments").id;
                var oList = this.getView().byId("idFruitList");
                var oItem = oList.getItems()[parseInt(sPath)];
                if(oItem){
                    oItem.setSelected(true);
                };

                // debugger;
            },
            onItemSelect : function(oEvent){
                // debugger;
                var oItem = oEvent.getParameter("listItem");
                var sPath = oItem.getBindingContextPath();
                var sFruit = this.getView().getModel().getProperty(sPath + '/name');
           
                this.oRouter.navTo("detail",{ id : sPath[sPath.length - 1]});
            },

            onLiveChange:function(oEvent){
                var sValue = oEvent.getParameter("newValue");
                var oList = this.getView().byId("idFruitList");
                  debugger;
                var oFilter = new Filter( { path : "name" , operator: FilterOperator.StartsWith , value1 : sValue } )
                oList.getBinding("items").filter(oFilter);
              
                
                // oList.getModel().filter(oFilter);
            }
        })
    }
)