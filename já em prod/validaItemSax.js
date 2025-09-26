/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/ui/serverWidget'], (serverWidget) => {

    function beforeLoad(context) {
        const form = context.form;
        const newRecord = context.newRecord;

        // Garante que o script só atue na transação desejada
        if (newRecord.type !== 'customtransaction_solicitacao_almoxarifa') return;

        if (context.type === context.UserEventType.CREATE ||
            context.type === context.UserEventType.EDIT) {

            try {
                // A sublista personalizada é 'line'
                const lineSublist = form.getSublist({ id: 'line' });

                if (lineSublist) {
                    const accountField = lineSublist.getField({ id: 'account' });
                    if (accountField) {
                        accountField.updateDisplayType({
                            displayType: serverWidget.FieldDisplayType.DISABLED
                        });
                    }
                }

            } catch (e) {
                log.error('Erro ao tentar desabilitar campo account na sublista line', e.message);
            }
        }
    }

    return {
        beforeLoad
    };
});
