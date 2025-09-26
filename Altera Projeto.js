/** 
 * @NApiVersion 2.x
 * @NScriptType ClientScript
 */
define([], function() {

    function fieldChanged(context) {
        var currentRecord = context.currentRecord;
        var sublistName = context.sublistId;
        var fieldId = context.fieldId;

        // Verificar se o campo alterado é custcol_apaa_projeto na sublista 'item'
        if (sublistName === 'item' && fieldId === 'custcol_apaa_projeto') {
            // Obter o valor do campo custcol_apaa_projeto
            var projectValue = currentRecord.getCurrentSublistValue({
                sublistId: 'item',
                fieldId: 'custcol_apaa_projeto'
            });

            // Definir o valor no campo customer
            currentRecord.setCurrentSublistValue({
                sublistId: 'item',
                fieldId: 'customer',
                value: projectValue // Atribuir o valor do projeto ao campo customer
            });
        }
    }

    return {
        fieldChanged: fieldChanged
    };
});
