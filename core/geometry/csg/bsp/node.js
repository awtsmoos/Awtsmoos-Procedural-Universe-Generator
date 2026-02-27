// B"H
/**
 * @file node.js
 * @brief A node in the spatial tree of existence.
 */
export class Node {
    constructor(parent) {
        this.plane = null;
        this.front = null;
        this.back = null;
        this.polygontreenodes = [];
        this.parent = parent;
    }

    invert() {
        const queue = [this];
        while (queue.length) {
            const n = queue.shift();
            if (n.plane) n.plane = n.plane.flipped();
            if (n.front) queue.push(n.front);
            if (n.back) queue.push(n.back);
            [n.front, n.back] = [n.back, n.front];
        }
    }

    clipPolygons(nodes, alsoRemoveCoplanarFront) {
        let args = { node: this, nodes };
        const stack = [];
        while (args) {
            const { node, nodes: currentNodes } = args;
            if (node.plane) {
                const back = [], front = [];
                const cpFront = alsoRemoveCoplanarFront ? back : front;
                currentNodes.forEach(n => {
                    if (!n.removed) n.splitByPlane(node.plane, cpFront, back, front, back);
                });
                if (node.front && front.length) stack.push({ node: node.front, nodes: front });
                if (node.back && back.length) stack.push({ node: node.back, nodes: back });
                else back.forEach(n => n.remove());
            }
            args = stack.pop();
        }
    }

    addPolygonTreeNodes(nodes) {
        let args = { node: this, nodes };
        const stack = [];
        while (args) {
            const { node, nodes: currentNodes } = args;
            if (!currentNodes.length) { args = stack.pop(); continue; }
            if (!node.plane) node.plane = currentNodes[0].polygon.plane;
            const front = [], back = [];
            currentNodes.forEach(n => n.splitByPlane(node.plane, node.polygontreenodes, back, front, back));
            if (front.length) { if (!node.front) node.front = new Node(node); stack.push({ node: node.front, nodes: front }); }
            if (back.length) { if (!node.back) node.back = new Node(node); stack.push({ node: node.back, nodes: back }); }
            args = stack.pop();
        }
    }
}
