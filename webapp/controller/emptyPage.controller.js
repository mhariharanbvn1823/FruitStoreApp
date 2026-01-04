sap.ui.define(["myFirstProject/controller/baseController"],

    function(oBaseController)
    {
        
        return oBaseController.extend( "myFirstProject.controller.emptyPage",{

            // onInit : function(){
            //     debugger;
            //     oBaseController.prototype.onInit.apply(this, arguments);

            //     this.oRouter =this.getOwnerComponent().getRouter();
            //     // this.hel = oBaseController.getContextPath();
            //     this.oRouter.getRoute("detail").attachMatched(this.routeCall,this);
            // },

            // routeCall : function(oEvent){
            //     debugger;
            // var sPath = "/fruits/" + oEvent.getParameter("arguments").id;
            // var oItemList = this.getView().byId("idListItem");
            // oItemList.bindObject(sPath)
                

            // }

            })
 
    }
)