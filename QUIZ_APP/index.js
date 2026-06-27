import fs from 'fs';
import chalk  from 'chalk';
import readline from 'readline'

const questions = JSON.parse(fs.readFileSync('questions.json','utf-8'))
const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

let score = 0;
let currIndex=0;

console.log(chalk.bold.yellowBright('welcome to quiz app'))

function showQuestion(){
    if(currIndex<questions.length){
        const q = questions[currIndex];
        console.log(chalk.blue(`\n ${currIndex+1}:${q.question}`))
        q.options.forEach((option,i) => {
            console.log(chalk.green(`${i+1}:${option}`))
        });
        rl.question(chalk.cyan(`asnwer your question enter number `),(answer)=>{
            const useranswer = parseInt(answer, 10)
            if(useranswer===q.answer){
                console.log(`correct`)
                score++;
            }
            else{
                console.log(`wrong , correct answer is ${q.answer}`)
            }
            currIndex++;
            showQuestion();
        })
    }
    else{
        console.log(chalk.green(`your score is ${score*100/6}%`))
        rl.close();
    }
}
showQuestion()