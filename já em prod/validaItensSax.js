/**
 * @NApiVersion 2.1
 * @NScriptType ClientScript
 */
define(['N/currentRecord'], (currentRecord) => {

    function pageInit(context) {
        try {
            let currentRec = currentRecord.get();
            let lineCount = currentRec.getLineCount({ sublistId: 'line' });

            for (let i = 0; i < lineCount; i++) {
                currentRec.selectLine({ sublistId: 'line', line: i });
                currentRec.getCurrentSublistField({ sublistId: 'line', fieldId: 'account' }).isDisabled = true;
                currentRec.commitLine({ sublistId: 'line' });
            }
        } catch (e) {
            console.error('Erro no pageInit:', e.message);
        }
    }

    function lineInit(context) {
        try {
            if (context.sublistId === 'line') {
                let currentRec = currentRecord.get();
                currentRec.getCurrentSublistField({ sublistId: 'line', fieldId: 'account' }).isDisabled = true;
            }
        } catch (e) {
            console.error('Erro no lineInit:', e.message);
        }
    }

    return {
        pageInit,
        lineInit
    };
});
