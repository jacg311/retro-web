// @ts-ignore
import fragShaderSource from '../shaders/main.frag'
// @ts-ignore
import vertShaderSource from '../shaders/main.vert'


export function initShaders(gl: WebGL2RenderingContext): WebGLProgram | null {
    const vertexShader = loadShader(gl, gl.VERTEX_SHADER, vertShaderSource)
    const fragmentShader = loadShader(gl, gl.FRAGMENT_SHADER, fragShaderSource)

    if (!vertexShader || !fragmentShader) {
        return null
    }

    const shaderProgram = gl.createProgram()
    gl.attachShader(shaderProgram, vertexShader)
    gl.attachShader(shaderProgram, fragmentShader)
    gl.linkProgram(shaderProgram)
    return shaderProgram
}

export function loadShader(gl: WebGL2RenderingContext, type: GLenum, source: string): WebGLShader | null {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(`Error during shader compilation: ${gl.getShaderInfoLog(shader)}`)
        gl.deleteShader(shader)
        return null
    }
    return shader
}

export function drawScene(gl: WebGL2RenderingContext, program: WebGLProgram) {
    gl.clearColor(0, 0, 0, 1)
    gl.clearDepth(1.0)
    gl.enable(gl.DEPTH_TEST)
    gl.depthFunc(gl.LEQUAL)

    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)

    gl.useProgram(program)
    gl.drawArrays(gl.TRIANGLES, 0, 4)
}

let deltaTime = 0

export function initGl() {
    const canvas = document.querySelector('#bg-canvas') as HTMLCanvasElement
    const gl = canvas.getContext('webgl2')

    if (gl === null) {
        console.error('WebGL didn\'t load. Whoops..')
        canvas.remove()
        return
    }

    const shaderProgram = initShaders(gl)
    if (!shaderProgram) {
        return
    }

    let then = 0

    function render(now: number) {
        now *= 0.001
        deltaTime = now - then
        then = now

        drawScene(gl!, shaderProgram!)
        requestAnimationFrame(render)
    }
    requestAnimationFrame(render)
}
