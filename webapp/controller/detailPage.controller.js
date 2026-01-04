sap.ui.define(["myFirstProject/controller/baseController",
                "sap/ui/model/Sorter",
                "sap/ui/model/Filter",
                "sap/ui/model/FilterOperator"
],

    function(oBaseController,Sorter,Filter,Filteroperator)
    {
        
        return oBaseController.extend( "myFirstProject.controller.detailPage",{

            onInit : function(){
                // debugger;
                oBaseController.prototype.onInit.apply(this, arguments);

                this.oRouter =this.getOwnerComponent().getRouter();
                // this.hel = oBaseController.getContextPath();
                this.oRouter.getRoute("detail").attachMatched(this.routeCall,this);
            },
            // checkSupplier:,
            sFruitName : null,
            routeCall : function(oEvent){
                // debugger;
            var sPath = "/fruits/" + oEvent.getParameter("arguments").id;
            var oVbox = this.getView().byId("idGrid");
            oVbox.bindObject(sPath)
            
            /* Sort the Supplier based on the fruit selected , in speciality we have fruit information  */
                this.sFruitName = this.getView().getModel().getProperty( sPath + "/name");
                // var oSupplerSet = this.getView().getModel().getProperty("/supplier");
                var that =this;
                // debugger;
                var oFilter = new Filter({
                    path:"specialty",
                    test : function(oFruitSupply){
                        // debugger;
                        var sResult = false;
                        oFruitSupply.forEach( (item)=>{
                            
                            if (item.name == that.sFruitName){
                                // console.log(true);
                               sResult = true;
                            };
                        });
                        // console.log(oFruitSupply, that.sFruitName,sResult);
                        return sResult;

                    }
                    // value1: sFruitName
                });
                debugger;
                this.getView().byId("idTable").getBinding().filter(oFilter);
            },
            bFilterOrder : true,
            filterCompany:function(){
                debugger;
                var oTable = this.getView().byId("idTable");
                var oColumns = oTable.getColumns();
                oColumns.forEach((oColumn) => {
                    var sLabelText = oColumn.getLabel().getText();
                    if( sLabelText == "Company"){
                        var sSort = "Ascending";
                        if(this.bFilterOrder){
                            sSort = "Descending";
                        }
                        oColumn.setSortOrder(sSort);
                    }
                });
                var oSorter = new Sorter({
                    path : "name",
                    descending : this.bFilterOrder
                });
                var hel = oTable.getBinding("rows").sort(oSorter);
                this.bFilterOrder = !this.bFilterOrder;
                debugger;
            },

            onIconTabSelect:function(oEvent){
                debugger;
                var sItemKey = oEvent.getParameter("key");
                var oModel = this.getOwnerComponent().getModel();
                var bSupplier = true; 
                var bCity = false;
                if(!(sItemKey === "supplier")){
                    bSupplier = false;
                    bCity = true;
                };
                oModel.setProperty("/iconTab",{
                    supplier : bSupplier,
                    city : bCity
                });
            }

            })
 
    }
)