const puppeteer = require('puppeteer');

const WORLD = "public";
const BASE_URL = `https://www.yourworldoftext.com/${WORLD}`;

const ZONE_SIZE = 900; 

function getRandomCoordinates() {
    const x = Math.floor(Math.random() * 50000) - 25000; 
    const y = Math.floor(Math.random() * 50000) - 25000;
    return { x, y };
}

let totalZonesCreated = 0;
let totalCharactersWritten = 0;

async function writeAtPosition(page, x, y, zoneNumber) {
    try {
        const url = `${BASE_URL}#${x},${y}`;
        console.log(`   🌐 Navigation vers ${url}`);
        
        await page.goto(url, { 
            waitUntil: 'networkidle0',
            timeout: 30000 
        });
        
        await page.waitForSelector('canvas#yourworld', { timeout: 10000 });
        
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        console.log(`   🖤 Création d'une ÉNORME zone noire ${ZONE_SIZE}x${ZONE_SIZE}...`);
        
        await page.click('canvas#yourworld');
        await new Promise(resolve => setTimeout(resolve, 500));
        
        await page.focus('textarea#world-input');
        
        const startTime = Date.now();
        
        for (let row = 0; row < ZONE_SIZE; row++) {
            for (let col = 0; col < ZONE_SIZE; col++) {
                await page.keyboard.type('█', { delay: 5 }); 
                totalCharactersWritten++;
            }
            
            if (row < ZONE_SIZE - 1) {
                await page.keyboard.press('Enter');
                await new Promise(resolve => setTimeout(resolve, 10));
            }
            
            if ((row + 1) % 50 === 0) {
                const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
                const progress = ((row + 1) / ZONE_SIZE * 100).toFixed(1);
                console.log(`   📝 Progression: ${row + 1}/${ZONE_SIZE} lignes (${progress}%) - ${elapsed}s écoulées`);
            }
        }
        
        const totalTime = ((Date.now() - startTime) / 1000).toFixed(1);
        console.log(`   ✅ Zone noire créée en ${totalTime}s !`);
        
        totalZonesCreated++;
        
        return true;
        
    } catch (error) {
        console.log(`   ⚠️  Erreur: ${error.message}`);
        return false;
    }
}

async function startBot() {
    console.log("🤖 Démarrage du bot YWOT - Mode DESTRUCTION INFINIE 💀\n");
    console.log(`📏 Taille des zones: ${ZONE_SIZE}x${ZONE_SIZE} caractères`);
    console.log(`📊 Total par zone: ${ZONE_SIZE * ZONE_SIZE} caractères (${(ZONE_SIZE * ZONE_SIZE / 1000000).toFixed(1)}M)\n`);
    console.log("⚠️  LE BOT NE S'ARRÊTERA JAMAIS ! (Ctrl+C pour arrêter)\n");
    console.log("⏳ Lancement du navigateur...\n");
    
    const browser = await puppeteer.launch({
        headless: false,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-web-security',
            '--disable-gpu'
        ]
    });
    
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');
    
    const zonesCreated = [];
    
    while (true) {
        const { x, y } = getRandomCoordinates();
        zonesCreated.push({ x, y, timestamp: new Date().toLocaleString() });
        
        console.log(`\n${'='.repeat(70)}`);
        console.log(`🖤 ZONE #${totalZonesCreated + 1} - ${new Date().toLocaleTimeString()}`);
        console.log(`   📊 Stats: ${totalZonesCreated} zones créées, ${(totalCharactersWritten / 1000000).toFixed(2)}M caractères`);
        console.log(`   📍 Coordonnées: (${x}, ${y})`);
        console.log(`   🔗 Lien: ${BASE_URL}#${x},${y}`);
        console.log(`${'='.repeat(70)}`);
        
        const success = await writeAtPosition(page, x, y, totalZonesCreated + 1);
        
        if (success) {
            console.log(`   ✅ Zone noire #${totalZonesCreated} créée avec succès !`);
        } else {
            console.log(`   ❌ Échec (on continue quand même...)`);
        }
        
        if (zonesCreated.length > 0) {
            console.log(`\n   📝 Dernières zones créées:`);
            zonesCreated.slice(-5).forEach((zone, i) => {
                console.log(`      ${zonesCreated.length - 4 + i}. (${zone.x}, ${zone.y}) - ${zone.timestamp}`);
            });
        }
        
        console.log(`\n   ⏳ Attente de 5 secondes avant la prochaine zone...`);
        await new Promise(resolve => setTimeout(resolve, 5000));
    }
    
}

process.on('SIGINT', () => {
    console.log('\n\n💀 ARRÊT DU BOT 💀\n');
    console.log(`📊 STATISTIQUES FINALES:`);
    console.log(`   🖤 Zones créées: ${totalZonesCreated}`);
    console.log(`   📝 Caractères écrits: ${totalCharactersWritten.toLocaleString()} (${(totalCharactersWritten / 1000000).toFixed(2)}M)`);
    console.log(`   📦 Données totales: ~${(totalCharactersWritten * 3 / 1024 / 1024).toFixed(2)} MB`);
    console.log('\n👋 Au revoir !\n');
    process.exit(0);
});

console.log('💀💀💀 MODE DESTRUCTION ACTIVÉ 💀💀💀\n');
startBot().catch(error => {
    console.error('\n❌ ERREUR FATALE:', error);
    console.log(`\n📊 Stats avant crash: ${totalZonesCreated} zones, ${(totalCharactersWritten / 1000000).toFixed(2)}M caractères\n`);
    process.exit(1);
});