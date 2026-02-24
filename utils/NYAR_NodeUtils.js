/**
 * @author Nikita (Nyarstot) Kozlov (github.com/nyarstot)
 */


/**
 * @abstract retrieves node name from native node path.
 * @param {node} nativeNode Toon Boom node 
 * @returns {String} string object with node name.
 */
function getNodeName(nativeNode) {
    return nativeNode.split("/").pop();
}

/**
 * @abstract collects all the top (Top/NodeName) nodes from the node veiw
 * regardless of it's type.
 * @returns {Array} array object with node view top nodes.
 */
function getAllTopNodes() {
    var root = node.root();
    var subnodeNumber = node.numberOfSubNodes(root);
    var rootSubnodes = [];

    for (var i=0; i < subnodeNumber; i++) {
        var node_ = node.subNode(root, i);
        rootSubnodes.push(node_);
    }

    return rootSubnodes;
}