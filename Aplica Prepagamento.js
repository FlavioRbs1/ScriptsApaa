/**
 * @NApiVersion 2.x
 * @NScriptType UserEventScript
 */
define(['N/record', 'N/log'], function(record, log) {
    function afterSubmit(context) {
        try {
            var prepaymentRecord = context.newRecord;
            var purchaseOrderId = prepaymentRecord.getValue({ fieldId: 'purchaseorder' });
            var paymentValue = parseFloat(prepaymentRecord.getValue({ fieldId: 'payment' }) || 0);

            log.debug("ID do Pedido de Compra", purchaseOrderId);
            log.debug("Valor do Pagamento (novo)", paymentValue);

            if (purchaseOrderId) {
                // Carrega o Pedido de Compra para obter o valor atual do campo custbody26
                var purchaseOrder = record.load({
                    type: record.Type.PURCHASE_ORDER,
                    id: purchaseOrderId,
                    isDynamic: false
                });

                var existingValue = parseFloat(purchaseOrder.getValue({ fieldId: 'custbody26' }) || 0);
                log.debug("Valor existente em custbody26", existingValue);

                var total = existingValue + paymentValue;
                log.debug("Novo total a ser salvo em custbody26", total);

                // Atualiza o Pedido de Compra com o novo valor acumulado
                var updatedId = record.submitFields({
                    type: record.Type.PURCHASE_ORDER,
                    id: purchaseOrderId,
                    values: {
                        custbody_prepgto_realizado: true,
                        custbody26: total
                    }
                });

                log.debug("Pedido de Compra atualizado", updatedId);
            } else {
                log.debug("Campo purchaseorder está vazio ou inválido");
            }
        } catch (e) {
            log.error('Erro ao atualizar o Pedido de Compra', e);
        }
    }

    return {
        afterSubmit: afterSubmit
    };
});
