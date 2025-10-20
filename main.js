const player = { name: 'Pikachu', maxHp: 100, hp: 100, nameEl: 'name-character', textEl: 'health-character', barEl: 'progressbar-character' };
const enemy1 = { name: 'Charmander', maxHp: 100, hp: 100, nameEl: 'name-enemy', textEl: 'health-enemy', barEl: 'progressbar-enemy' };
const enemy2 = { name: 'Bulbasaur', maxHp: 100, hp: 100, nameEl: 'name-enemy2', textEl: 'health-enemy2', barEl: 'progressbar-enemy2' };

function el(id) { return document.getElementById(id); }

function random(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }


function logBattle({ attacker, target, damage, remainingHp }) {
    const logsDiv = el('logs');
    if (!logsDiv) return;

    let text = '';
    if (typeof logs !== 'undefined' && Array.isArray(logs) && logs.length > 0) {
        const idx = random(0, logs.length - 1);
        const template = logs[idx];

        text = template.replace(/\[ПЕРСОНАЖ №1\]/g, attacker).replace(/\[ПЕРСОНАЖ №2\]/g, target);
    } else {
        text = `${attacker} атакував ${target}`;
    }

    text += ` — втрата ${damage}, залишилось ${remainingHp} HP`;

    const p = document.createElement('p');
    p.textContent = text;
    logsDiv.insertBefore(p, logsDiv.firstChild);
}



const fighterMethods = {
    takeDamage(amount) {
        const { hp } = this;
        this.hp = Math.max(0, hp - amount);
        this.updateUI();
    },
    updateUI() {
        const { name, nameEl, textEl, barEl, hp, maxHp } = this;
        const nameElem = el(nameEl);
        const textElem = el(textEl);
        const barElem = el(barEl);
        if (nameElem) nameElem.textContent = name;
        if (textElem) textElem.textContent = `${hp} / ${maxHp}`;
        if (barElem) {
            const pct = Math.round((hp / maxHp) * 100);
            barElem.style.width = pct + '%';
            barElem.classList.remove('low', 'critical');
            if (pct <= 25) barElem.classList.add('critical');
            else if (pct <= 50) barElem.classList.add('low');
        }
    },
    attack(target, minDmg, maxDmg) {
        const dmg = random(minDmg, maxDmg);
        target.takeDamage(dmg);
        const { name: attackerName } = this;
        const { name: targetName, hp } = target;
        console.log(`${attackerName} наніс ${dmg} шкоди ${targetName}`);
        // Формируем лог из шаблона и добавляем информацию о уроне и остатке HP
        const text = generateLog(this, target);
        const logsDiv = el('logs');
        if (logsDiv) {
            const p = document.createElement('p');
            p.textContent = `${text} — втрата ${dmg}, залишилось ${hp} HP`;
            logsDiv.insertBefore(p, logsDiv.firstChild);
        }
    }
};

Object.assign(player, fighterMethods);
Object.assign(enemy1, fighterMethods);
Object.assign(enemy2, fighterMethods);

document.addEventListener('DOMContentLoaded', () => {
    player.updateUI();
    enemy1.updateUI();
    enemy2.updateUI();
    const [btnKick, btnSpecial, btnBattle] = [el('btn-kick'), el('btn-special'), el('btn-battle')];

    if (btnKick) btnKick.addEventListener('click', () => player.attack(enemy1, 8, 14));

    if (btnSpecial) btnSpecial.addEventListener('click', () => player.attack(enemy2, 15, 25));

    if (btnBattle) btnBattle.addEventListener('click', () => {
        const [d1, d2] = [random(5, 20), random(5, 20)];
        enemy1.takeDamage(d1);
        enemy2.takeDamage(d2);
        const { name: n1 } = enemy1;
        const { name: n2 } = enemy2;
        console.log(`Battle: ${n1} -${d1}, ${n2} -${d2}`);
        logBattle({ attacker: 'Битва', target: n1, damage: d1, remainingHp: enemy1.hp });
        logBattle({ attacker: 'Битва', target: n2, damage: d2, remainingHp: enemy2.hp });
    });
});

