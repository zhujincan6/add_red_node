十字辅助线中心添加红点

关键代码：

```javascript
    /**
     * Render 3D crosshairs at the current crosshair position with optional depth testing and transparency.
     * @internal
     */
    drawCrosshairs3D(isDepthTest = true, alpha = 1, mvpMtx = null, is2DView = false, isSliceMM = true) {
        ...
    }
```  

```javascript

        {
            if (!is2DView && window.showDot) {
                const dotRadius = 4;  // 小球半径
                const latitudeBands = 12;
                const longitudeBands = 12;
                const verts = [];
                const indices = [];

                // 生成球体顶点
                for (let lat = 0; lat <= latitudeBands; lat++) {
                    const theta = lat * Math.PI / latitudeBands;
                    const sinTheta = Math.sin(theta);
                    const cosTheta = Math.cos(theta);

                    for (let lon = 0; lon <= longitudeBands; lon++) {
                        const phi = lon * 2 * Math.PI / longitudeBands;
                        const sinPhi = Math.sin(phi);
                        const cosPhi = Math.cos(phi);

                        const x = cosPhi * sinTheta;
                        const y = sinPhi * sinTheta;
                        const z = cosTheta;

                        verts.push(
                            mm[0] + dotRadius * x,
                            mm[1] + dotRadius * y,
                            mm[2] + dotRadius * z
                        );
                    }
                }

                // 生成三角形索引
                for (let lat = 0; lat < latitudeBands; lat++) {
                    for (let lon = 0; lon < longitudeBands; lon++) {
                        const first = lat * (longitudeBands + 1) + lon;
                        const second = first + longitudeBands + 1;

                        indices.push(first, second, first + 1);
                        indices.push(second, second + 1, first + 1);
                    }
                }

                // 创建 VAO/VBO/EBO
                if (!this.__dotVAO) {
                    this.__dotVAO = gl.createVertexArray();
                    this.__dotVBO = gl.createBuffer();
                    this.__dotEBO = gl.createBuffer();
                }

                gl.bindVertexArray(this.__dotVAO);

                gl.bindBuffer(gl.ARRAY_BUFFER, this.__dotVBO);
                gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.DYNAMIC_DRAW);

                gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.__dotEBO);
                gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(indices), gl.DYNAMIC_DRAW);

                gl.enableVertexAttribArray(0);
                gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0);

                // 设置圆点为绿色
                gl.uniform4fv(crosshairsShader.uniforms.surfaceColor, [1, 0, 0, 1]);

                gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_INT, 0);
            }
        }
```