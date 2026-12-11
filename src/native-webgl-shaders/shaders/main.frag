precision mediump float; // 这是一个片段着色器，使用中等精度的浮点数

varying vec3 v_color; // 从顶点着色器传递过来的颜色值

void main() {
    gl_FragColor = vec4(v_color, 1.0);
}