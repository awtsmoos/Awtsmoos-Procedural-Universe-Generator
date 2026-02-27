// B"H
/**
 * @file tree.js
 * @brief The root of spatial knowledge.
 */
import { Node } from './node.js';
import { PolygonTreeNode } from './polygonTreeNode.js';

export class Tree {
    constructor(polygons) {
        this.polygonTree = new PolygonTreeNode();
        this.rootnode = new Node(null);
        if (polygons) this.addPolygons(polygons);
    }

    invert() {
        // Invert all polygons in the reconstruction tree
        const queue = [this.polygonTree];
        while (queue.length) {
            const n = queue.shift();
            if (n.polygon) n.polygon = n.polygon.flipped();
            n.children.forEach(c => queue.push(c));
        }
        this.rootnode.invert();
    }

    clipTo(tree, alsoRemoveCoplanarFront = false) {
        const queue = [this.rootnode];
        while (queue.length) {
            const node = queue.shift();
            if (node.polygontreenodes.length) {
                tree.rootnode.clipPolygons(node.polygontreenodes, alsoRemoveCoplanarFront);
            }
            if (node.front) queue.push(node.front);
            if (node.back) queue.push(node.back);
        }
    }

    allPolygons() {
        const res = [];
        this.polygonTree.getPolygons(res);
        return res;
    }

    addPolygons(polygons) {
        const nodes = polygons.map(p => this.polygonTree.addChild(p));
        this.rootnode.addPolygonTreeNodes(nodes);
    }
}
