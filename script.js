function DoCalc() {
	// Get input field values
	let hits = Number(document.getElementById("hits").value)
	let hours = Number(document.getElementById("hours").value)
	let years = Number(document.getElementById("years").value)
	
	let lifts = Number(document.getElementById("lifts").value)
	
	let biasLong = Number(document.getElementById("biasLong").value)
	let biasRapier = Number(document.getElementById("biasRapier").value)
	let biasSabre = Number(document.getElementById("biasSabre").value)
	let biasAxe = Number(document.getElementById("biasAxe").value)
	let biasArming = Number(document.getElementById("biasArming").value)
	let biasPole = Number(document.getElementById("biasPole").value)
	let biasSpear = Number(document.getElementById("biasSpear").value)
	
	// Calculate weapon str bonus	
	let weaponValues = [
		{weight: biasLong, str: 22},
		{weight: biasRapier, str: 16},
		{weight: biasSabre, str: 14},
		{weight: biasAxe, str: 20},
		{weight: biasArming, str: 12},
		{weight: biasPole, str: 20},
		{weight: biasSpear, str: 12}
	]
	
	let totalWeight = 0
	let totalStr = 0
	for(let i=0;i<weaponValues.length;i++)
	{
		totalWeight += weaponValues[i].weight
		totalStr += weaponValues[i].weight * weaponValues[i].str
	}
	
	let averageStrBonus = totalStr / totalWeight
	
	// Calculate xp gains per week for duration
	const xpDamage = 1.33333        // Controlled attack style xp per damage
	const xpLiftHr = 12000 * 0.25   // 1:3 ratio of actually working out to resting inbetween sets. the 12000 is just the xp/hr of blast furnace pump
	
	let xpAtk = 0
	let xpStr = 0
	let xpDef = 0
	let xpHit = 1154   // Players start at level 10 hitpoints which is this much xp
	
	let lvlStr = 1
	
	for(let i=0;i<years*52;i++)
	{
		// From fencing
		for(let j=0;j<hits;j++)
		{
			let effStr = GetLevel(xpStr) + 1 + 8                                     // +1 is the controlled style bonus, +8 is just part of formula
			let maxHit = Math.floor(0.5 + effStr * ((averageStrBonus + 64) / 640))   // max hit formula
			let dmg = Math.floor(Math.random() * maxHit) + 1                         // damage roll
			xpAtk += xpDamage * dmg
			xpStr += xpDamage * dmg
			xpDef += xpDamage * dmg
			xpHit += xpDamage * dmg
			
			//console.log("LVL = " + GetLevel(xpStr) + "   DMG = " + dmg)
		}
		
		// From lifting
		xpStr += lifts * xpLiftHr;
	}
	
	// Write output
	let resultElement = document.getElementById("results");
	let outputElement = document.getElementById("output");
	
	resultElement.style = "display: block";
	
	let combatLevel = ((GetLevel(xpDef) + GetLevel(xpHit))* .25) + ((GetLevel(xpAtk) + GetLevel(xpStr)) * .325)
	
	outputElement.innerHTML = 
		//"Average Weapon STR Bonus = " + averageStrBonus + " </br> " +
		"Combat Level  = " + combatLevel + " </br> " +
		"Attack Level  = " + GetLevel(xpAtk) + " </br> " +
		"Strength Level  = " + GetLevel(xpStr) + " </br> " +
		"Defense Level  = " + GetLevel(xpDef) + " </br> " +
		"Hitpoints Level  = " + GetLevel(xpHit) + " </br> "
}

function GetLevel(exp) {
		let points = 0
        for (let lvl = 1; lvl <= 99; lvl++) {
            points += Math.floor((lvl + 300.0 * Math.pow(2.0, lvl / 7.0))/4)
			if(points >= exp)
			{
				return lvl
			}
        }
        return 99
    }