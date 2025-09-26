/**
 * @NApiVersion 2.1
 * @NScriptType ClientScript
 */
define(['N/currentRecord'], function (currentRecord) {

    function pageInit(context) {
        try {
            // Só executa no modo "create"
            if (context.mode !== 'create') {
                return;
            }

            var rec = context.currentRecord;

            // Aguarda ~10 segundos para o sistema carregar installments
            setTimeout(function () {
                var lineCount = rec.getLineCount({ sublistId: 'installment' });

                for (var i = 0; i < lineCount; i++) {
                    rec.selectLine({
                        sublistId: 'installment',
                        line: i
                    });

                    rec.setCurrentSublistValue({
                        sublistId: 'installment',
                        fieldId: 'custrecord_brl_inst_l_pay_method',
                        value: 1
                    });

                    rec.commitLine({
                        sublistId: 'installment'
                    });
                }

                console.log("Pagamento definido como 1 para todas as parcelas (somente em criação).");
            }, 10000);

        } catch (e) {
            console.log('Erro no pageInit: ' + e.message);
        }
    }

    return {
        pageInit: pageInit
    };
});
