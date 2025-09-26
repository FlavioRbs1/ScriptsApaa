/**
 * @NApiVersion 2.x
 * @NScriptType ClientScript
 */
define(['N/currentRecord'], function(currentRecord) {

    function validateLine(context) {
        if (context.sublistId === 'item') {
            var currentRec = currentRecord.get();
            var contaCabecalho = currentRec.getValue({ fieldId: 'custbody_conta_de_ajuste' });

            if (contaCabecalho) {
                currentRec.setCurrentSublistValue({
                    sublistId: 'item',
                    fieldId: 'account',
                    value: contaCabecalho,
                    ignoreFieldChange: true
                });
            }
        }

        return true;
    }

    return {
        validateLine: validateLine
    };
});
