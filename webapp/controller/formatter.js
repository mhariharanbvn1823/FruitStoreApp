sap.ui.define(
    [],

    function(){
    return {

        getSeason : function(sSeason){
            debugger;
            return "Season-" + sSeason;
        },

        getStatus : function(sAvailability){
            switch(sAvailability){
                case "A":
                    return "Success";
                    break;
                case "D":
                    return "Error";
                    break;
                case "P":
                    return "Information";
                    break;
                case "O":
                    return "Warning";
                    break;
                
            }
        },
        getStatusText : function(sAvailability){
            switch(sAvailability){
                case "A":
                    return "Available";
                    break;
                case "D":
                    return "Discontinued";
                    break;
                case "P":
                    return "Planned";
                    break;
                case "O":
                    return "Out of Stock";
                    break;
                
            }
        },

        getHtmlText:function(sName){
            if(!sName){
                return
            };
            sName = sName.toUpperCase();
            return "<em><H1>" + sName + "</H1></em>".toUpperCase();
        },

        putSimpleForm:function(sLabel,sValue){
            return sLabel + " : " + sValue;
        }

    };
    }
)