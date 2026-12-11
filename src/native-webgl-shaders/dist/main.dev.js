"use strict";

var canvas = document.getElementById('glcanvas');
var gl = canvas.getContext('webgl'); // 引入着色器代码

function loadshader(url) {
  var response;
  return regeneratorRuntime.async(function loadshader$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.next = 2;
          return regeneratorRuntime.awrap(fetch(url));

        case 2:
          response = _context.sent;

          if (response.ok) {
            _context.next = 5;
            break;
          }

          throw new Error("Failed to load shader: ".concat(response.statusText));

        case 5:
          _context.next = 7;
          return regeneratorRuntime.awrap(response.text());

        case 7:
          return _context.abrupt("return", _context.sent);

        case 8:
        case "end":
          return _context.stop();
      }
    }
  });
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
  var shader = gl.createShader(type); // 创建着色器对象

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


function init() {
  var vsSource, fsSource, vertexShader, fragmentShader, program, vertices, vertexBuffer, aPosition, aColor;
  return regeneratorRuntime.async(function init$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _context2.next = 2;
          return regeneratorRuntime.awrap(loadshader('shaders/main.vert'));

        case 2:
          vsSource = _context2.sent;
          _context2.next = 5;
          return regeneratorRuntime.awrap(loadshader('shaders/main.frag'));

        case 5:
          fsSource = _context2.sent;
          // 创建顶点着色器和片段着色器对象
          vertexShader = createshader(gl, gl.VERTEX_SHADER, vsSource); // 创建顶点着色器对象

          fragmentShader = createshader(gl, gl.FRAGMENT_SHADER, fsSource); // 创建片段着色器对象

          program = gl.createProgram(); // 创建着色器程序对象

          gl.attachShader(program, vertexShader); // 将顶点着色器附加到程序对象

          gl.attachShader(program, fragmentShader); // 将片段着色器附加到程序对象

          gl.linkProgram(program); // 链接着色器程序对象

          gl.useProgram(program); // 使用着色器程序对象
          // 数据准备

          vertices = new Float32Array([// 顶点坐标 (x, y) 和颜色 (r, g, b)
          -0.5, -0.5, 1.0, 0.0, 0.0, // 左下角顶点 (红色)
          0.5, -0.5, 0.0, 1.0, 0.0, // 右下角顶点 (绿色)
          0.0, 0.5, 0.0, 0.0, 1.0 // 顶部顶点 (蓝色)
          ]);
          vertexBuffer = gl.createBuffer(); // 创建顶点缓冲区对象

          gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer); // 绑定顶点缓冲区对象

          gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW); // 将顶点数据传入缓冲区对象

          aPosition = gl.getAttribLocation(program, 'a_position'); // 获取顶点位置属性的地址

          gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 5 * Float32Array.BYTES_PER_ELEMENT, 0); // 将缓冲区对象分配给顶点位置属性

          gl.enableVertexAttribArray(aPosition); // 启用顶点位置属性

          aColor = gl.getAttribLocation(program, 'a_color'); // 获取顶点颜色属性的地址

          gl.vertexAttribPointer(aColor, 3, gl.FLOAT, false, 5 * Float32Array.BYTES_PER_ELEMENT, 2 * Float32Array.BYTES_PER_ELEMENT); // 将缓冲区对象分配给顶点颜色属性

          gl.enableVertexAttribArray(aColor); // 启用顶点颜色属性
          // 绘制

          gl.clearColor(0.15, 0.15, 0.15, 1.0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.drawArrays(gl.TRIANGLES, 0, 3);

        case 26:
        case "end":
          return _context2.stop();
      }
    }
  });
} // 执行初始化


init()["catch"](function (err) {
  return console.error(err);
});