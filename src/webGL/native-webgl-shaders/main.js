const canvas = document.getElementById('glcanvas');
const gl = canvas.getContext('webgl');

// 引入着色器代码
async function loadshader(url) {
    // 使用 fetch API 加载着色器代码
    const response = await fetch(url);

    // 检查响应状态码
    if (!response.ok) {
        throw new Error(`Failed to load shader: ${response.statusText}`);
    }
    
    return await response.text(); // 返回着色器代码文本
}

/**
 * @function - createshader
 * 创建着色器对象并编译着色器代码
 * @param {WebGLRenderingContext} gl - WebGL上下文 
 * @param {number} type - 着色器类型 (gl.VERTEX_SHADER 或 gl.FRAGMENT_SHADER)
 * @param {string} source - 着色器代码
 * @returns {WebGLShader} - 编译后的着色器对象
*/

function createshader(gl, type, source) {
    const shader = gl.createShader(type); // 创建着色器对象
    gl.shaderSource(shader, source); // 设置着色器代码
    gl.compileShader(shader); // 编译着色器代码

    // 检查编译状态，如果编译失败，输出错误信息并删除着色器对象
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Error compiling shader:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader); // 删除着色器对象
        return null;
    }

    return shader;
}

/**
 * @function - init
 * 初始化WebGL程序，加载着色器代码，创建着色器对象并链接着色器程序
*/

async function init() {
    // 加载顶点着色器和片段着色器代码
    const vsSource = await loadshader('shaders/main.vert');
    const fsSource = await loadshader('shaders/main.frag');

    // 创建顶点着色器和片段着色器对象
    const vertexShader = createshader(gl, gl.VERTEX_SHADER, vsSource); // 创建顶点着色器对象
    const fragmentShader = createshader(gl, gl.FRAGMENT_SHADER, fsSource); // 创建片段着色器对象

    const program = gl.createProgram(); // 创建着色器程序对象
    gl.attachShader(program, vertexShader); // 将顶点着色器附加到程序对象
    gl.attachShader(program, fragmentShader); // 将片段着色器附加到程序对象
    gl.linkProgram(program); // 链接着色器程序对象
    gl.useProgram(program); // 使用着色器程序对象

    // 数据准备
    const vertices = new Float32Array([
        // 顶点坐标 (x, y) 和颜色 (r, g, b)
        -0.5, -0.5, 1.0, 0.0, 0.0, // 左下角顶点 (红色)
         0.5, -0.5, 0.0, 1.0, 0.0, // 右下角顶点 (绿色)
         0.0,  0.5, 0.0, 0.0, 1.0  // 顶部顶点 (蓝色)
    ]);

    const vertexBuffer = gl.createBuffer(); // 创建顶点缓冲区对象
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer); // 绑定顶点缓冲区对象
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW); // 将顶点数据传入缓冲区对象

    const aPosition = gl.getAttribLocation(program, 'a_position'); // 获取顶点位置属性的地址
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 5 * Float32Array.BYTES_PER_ELEMENT, 0); // 将缓冲区对象分配给顶点位置属性
    gl.enableVertexAttribArray(aPosition); // 启用顶点位置属性

    const aColor = gl.getAttribLocation(program, 'a_color'); // 获取顶点颜色属性的地址
    gl.vertexAttribPointer(aColor, 3, gl.FLOAT, false, 5 * Float32Array.BYTES_PER_ELEMENT, 2 * Float32Array.BYTES_PER_ELEMENT); // 将缓冲区对象分配给顶点颜色属性
    gl.enableVertexAttribArray(aColor); // 启用顶点颜色属性

  // 绘制
  gl.clearColor(0.15, 0.15, 0.15, 1.0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

// 执行初始化
init().catch(err => console.error(err));