const input = document.querySelector('.input')
const button = document.querySelector('.btn')
const gameTime = document.querySelector('.time')
const gameZone = document.querySelector('.game__box')

let score = 0
let time  = 0
let interval = 0


button.addEventListener('click', () => {
    if(input.value > 4) {
        time = input.value
        input.value = ''
        gameZone.innerHTML = ''
        score = 0
        startGame()
    }else {
        alert('Для старта игру нужно вести минимум 5 секунд')
    }
})

gameZone.addEventListener('click', (event) => {
    if(event.target.classList.contains('ball')) {
        score++
        event.target.remove()
        createBall()
    }
})


function startGame() {
    button.disabled = true
    gameTime.innerHTML = time
    interval =  setInterval(() => decreaseTime(), 1000);
    createBall()
}


function decreaseTime() {
    if(time == 1) {
        gameTime.innerHTML = 0
        endGame()
    }else {
        gameTime.innerHTML = --time
    }
}

function endGame() {
    button.disabled = false
    gameZone.innerHTML = `<h2>Вы набрали: ${score} баллов</h2>`
    clearInterval(interval)
}

function createBall() {
    let ball = document.createElement('div')
    ball.classList.add('ball')
    let fig = ['ball', 'kv', 'tr']
    ball.classList.add(fig[random(0,2)])
    
    let size = random(10, 40)
    
    const color = ['red', 'green', 'yellow', 'purple', 'blue', 'orange', 'pink']
    ball.style.width = size + 'px'
    ball.style.height = size + 'px'
    ball.style.background = ball.style.background = color[Math.floor(Math.random() * color.length)]
    
    let params = gameZone.getBoundingClientRect()
    
    let leftValue = random(0,params.width - size)
    let topValue  = random(0,params.height - size)
    
    ball.style.left = leftValue + 'px'
    ball.style.top  = topValue + 'px'
    
    
    gameZone.append(ball)
}

function random(min,max) {
    return Math.floor(Math.random() * ( max + 1 - min ) + min)
}