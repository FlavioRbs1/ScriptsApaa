/**
 * @NApiVersion 2.x
 * @NScriptType UserEventScript
 */
define(['N/record', 'N/redirect', 'N/url'], function(record, redirect, url) {
    function afterSubmit(context) {
        if (context.type !== context.UserEventType.CREATE && context.type !== context.UserEventType.EDIT) return;

        var billRecord = context.newRecord;
        var createdFrom = billRecord.getValue({ fieldId: 'createdfrom' });

        if (!createdFrom) return;

        // Redireciona para uma Suitelet que vai mostrar as provisões vinculadas ao PO
        var suiteletUrl = url.resolveScript({
            scriptId: 'customscript_suitelet_provisoes',
            deploymentId: 'customdeploy_suitelet_provisoes',
            params: {
                poId: createdFrom
            }
        });

        // Redireciona após salvar
        redirect.redirect({
            url: suiteletUrl
        });
    }

    return {
        afterSubmit: afterSubmit
    };
});
