/**
 * @NApiVersion 2.x
 * @NScriptType UserEventScript
 */
define(['N/record', 'N/log'], function(record, log) {
    function afterSubmit(context) {
        var prepaymentRecord = context.newRecord;
        var vendorId = prepaymentRecord.getValue({ fieldId: 'entity' });
        var purchaseOrderId = prepaymentRecord.getValue({ fieldId: 'purchaseorder' });
        var paymentValue = parseFloat(prepaymentRecord.getValue({ fieldId: 'payment' }) || 0);

        log.debug("ID do Pedido de Compra", purchaseOrderId);
        log.debug("Valor do Pagamento (novo)", paymentValue);
        log.debug("Valor do Vendor ", vendorId);
        try {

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
                // var fornecedor = record.load({
                //     type: record.Type.VENDOR,
                //     id: vendorId,
                //     isDynamic: false
                // });
                log.debug("Encontrado Fornecedor "+vendorId)
            }
        } catch (e) {
            log.error('Erro ao atualizar o Pedido de Compra', e);
        }
    }

    return {
        afterSubmit: afterSubmit
    };
});