// 顶点着色器 (Vertex Shader)
attribute vec2 a_position;
attribute vec3 a_color;

// 将顶点着色器中的颜色值传递给片段着色器
varying vec3 v_color;

void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
    v_color = a_color;
}