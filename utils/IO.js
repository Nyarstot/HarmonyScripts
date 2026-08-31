
/**
 * @abstract reads given JSON document and return it as JSON object
 * @param {String} asFilePath path to json file 
 * @returns {JSON} json object
 */
function readJsonFile(asFilePath) {
    var file = new File(asFilePath);

    if (file.exists) {
        file.open(QIODevice.ReadOnly | QIODevice.Text);
        var content = file.read();
        return JSON.parse(content);
    }

    MessageLog.error()
    return null;
}

function stringifyAndParseJson(aJSON) {
    var stringifyed = JSON.stringify(aJSON);
    return JSON.parse(stringifyed);
}
