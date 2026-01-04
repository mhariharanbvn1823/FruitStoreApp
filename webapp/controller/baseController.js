sap.ui.define(
    ["sap/ui/core/mvc/Controller",
        "myFirstProject/controller/formatter"
    ],
    function(oController,Formatter){

        return oController.extend("myFirstProject.controller.baseController",{
            oFormatter : Formatter,
            
            onInit:function(){
                this.sContextPath = null;
            },
            getContextPath : function(){
                debugger;
                return this.sContextPath;
            },
            setContextPath : function(sPath){
                debugger;
                this.sContextPath = sPath;
                return;
            }
            
      


        })
    }

)