sap.ui.define(['sap/dm/dme/podfoundation/component/production/ProductionUIComponent'], function(ProductionUIComponent) {
  'use strict';

  /**
     * 
     */
  var Component = ProductionUIComponent.extend('stellium.ext.podplugins.manageCancellationPlugin.Component', {
    metadata: {
      manifest: 'json'
    },
    displayTarget: function(sTargetName, oData) {
      this.clearTarget();
      this.getTargets().display(sTargetName, oData);
    },

    clearTarget: function() {
      let oPage = this.getRootControl().byId('idPage');
      if(oPage && oPage instanceof sap.m.Page){
        oPage.removeAllContent();
        oPage.setShowHeader(false);
      }
    }
  });

  return Component;
});
