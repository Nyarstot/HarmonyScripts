/**
 * @class HashMap
 * A thin wrapper around basic js map
 */
var HashMap = function HashMap() {
    this.__map = {};
}

/**
 * @method set
 * Sets given value to hash map under given key
 * @param {String} asKey - key name.
 * @param {any} aValue - value.
 */
HashMap.prototype.set = function(asKey, aValue) {
    this.__map[asKey] = aValue;
}

/**
 * @method get
 * Returns value from given key.
 * @param {String} asKey - key name.
 * @returns {any} - value from given key.
 */
HashMap.prototype.get = function(asKey) {
    if (this.hasKey(asKey)) {
        return this.__map[asKey];
    }
    return null;
}

/**
 * @method remove
 * Delete given key from the map with it's value
 * @param {String} asKey - key name.
 */
HashMap.prototype.remove = function(asKey) {
    if (this.hasKey(asKey)) {
        delete this.__map[asKey];
    }
}

/**
 * @method clear
 * Wipes away the whole map.
 */
HashMap.prototype.clear = function() {
    for (var item in this.__map) {
        delete this.__map[item];
    }
}

/**
 * @method isEmpty
 * Returns info if map is empty.
 * @returns {boolean} - **true** if map is empty. **false** if not. 
 */
HashMap.prototype.isEmpty = function() {
    if (this.keys().length > 0) {
        return true;
    }
    return false;
}

/**
 * @method keys
 * Returns the whole map list. Used to iterate by it's names.
 * @returns {Object} - map object.
 */
HashMap.prototype.keys = function() {
    return this.__map;
}

/**
 * @method hasKey
 * Cheks if given key name already in map.
 * @param {String} asKey - key name.
 * @returns {boolean} - **true** if key name already exists. **false** if not.
 */
HashMap.prototype.hasKey = function(asKey) {
    if (asKey in this.__map) {
        return true;
    }
    return false;
}