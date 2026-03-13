const fs = require('fs');
const os = require('os');

//
console.log('---\n1. Hello World');
// ---- #1. Hello World ----
try {
    fs.writeFileSync('greet.txt', 'Hello, Node.js!');
} catch (err) {
    console.log(err);
}

//
console.log('---\n2. Read & Log');
// ---- #2. Read & Log ----
try {
    const data = fs.readFileSync('greet.txt', 'utf8');
    console.log(data);
} catch (err) {
    console.log(err);
}

//
console.log('---\n3. Check Existence');
// ---- #3. Check Existence ----
try {
    const exists = fs.existsSync('data.json');
    console.log(`File exists: ${exists}`);
} catch (err) {
    console.log(err);
}

//
console.log('---\n4. Append Data');
// ---- #4. Append Data ----
try {
    fs.appendFileSync('log.txt', `${new Date().toISOString()}\n`);
} catch (err) {
    console.log(err);
}

//
console.log('---\n5. Rename File');
// ---- #5. Rename File ----
try {
    let file = 'old_name.txt';
    if (fs.existsSync(file)) {
        fs.renameSync(file, 'new_name.txt');
    } else {
        console.log(`File ${file} does not exist`);
    }
} catch (err) {
    console.log(err);
}

//
console.log('---\n6. Delete File');
// ---- #6. Delete File ----
try {
    let file = 'temp.txt';
    if (fs.existsSync(file)) {
        fs.unlinkSync(file);
    } else {
        console.log(`File ${file} does not exist`);
    }
} catch (err) {
    console.log(err);
}

//
console.log('---\n7. Create Folder');
// ---- #7. Create Folder ----
try {
    const dir = 'test_folder';
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir);
    } else {
        console.log(`Directory ${dir} already exists`);
    }
} catch (err) {
    console.log(err);
}

//
console.log('---\n8. List Files');
// ---- #8. List Files ----
try {
    const files = fs.readdirSync('.');
    console.log('Files in current directory:');
    files.forEach(file => console.log(file));
} catch (err) {
    console.log(err);
}

//
console.log('---\n9. Copy File');
// ---- #9. Copy File ----
try {
    const src = 'source.txt';
    const dest = 'destination.txt';
    if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
    } else {
        console.log(`Source file ${src} does not exist`);
    }
} catch (err) {
    console.log(err);
}

//
console.log('---\n10. File Info');
// ---- #10. File Info ----
try {
    const file = 'greet.txt';
    if (fs.existsSync(file)) {
        const stats = fs.statSync(file);
        console.log(`Size: ${ (stats.size / 1024).toFixed(3) } KB`);
        console.log(`Created: ${stats.birthtime}`);
        console.log(`Modified: ${stats.mtime}`);
    } else {
        console.log(`File ${file} does not exist`);
    }
} catch (err) {
    console.log(err);
}

//
console.log('---\n11. Remove Folder');
// ---- #11. Remove Folder ----
try {
    const dir = 'test_folder';
    if (fs.existsSync(dir)) {
        fs.rmdirSync(dir);
        console.log(`Folder ${dir} removed`);
    } else {
        console.log(`Folder ${dir} does not exist`);
    }
} catch (err) {
    console.log(err);
}

//
console.log('---\n12. Sync vs Async');
// ---- #12. Sync vs Async ----
try {
    // Sync
    const syncData = fs.readFileSync('greet.txt', 'utf8');
    console.log('Synchronous read:', syncData);

    // Async
    fs.readFile('greet.txt', 'utf8', (err, asyncData) => {
        if (err) {
            console.log(err);
        } else {
            console.log('Asynchronous read:', asyncData);
        }
    });
} catch (err) {
    console.log(err);
}

//
console.log('---\n13. Write JSON');
// ---- #13. Write JSON ----
try {
    const obj = { name: 'John Doe', age: 30, city: 'Paris' };
    fs.writeFileSync('data.json', JSON.stringify(obj));
} catch (err) {
    console.log(err);
}

//
console.log('---\n14. Read JSON');
// ---- #14. Read JSON ----
try {
    const jsonData = fs.readFileSync('data.json', 'utf8');
    const obj = JSON.parse(jsonData);
    console.log(obj.name);
} catch (err) {
    console.log(err);
}

//
console.log('---\n15. Recursive Mkdir');
// ---- #15. Recursive Mkdir ----
try {
    const nestedDir = 'logs/2026/march';
    if (!fs.existsSync(nestedDir)) {
        fs.mkdirSync(nestedDir, { recursive: true });
        console.log(`${nestedDir} created`);
    } else {
        console.log(`${nestedDir} already exists`);
    }
} catch (err) {
    console.log(err);
}

//
console.log('---\n16. OS Name');
// ---- #16. OS Name ----
try {
    console.log(`Operating System: ${os.type()}`);
} catch (err) {
    console.log(err);
}

//
console.log('---\n17. CPU Info');
// ---- #17. CPU Architecture ----
try {
    console.log(`CPU Architecture: ${os.arch()}`);
} catch (err) {
    console.log(err);
}

//
console.log('---\n18. Uptime');
// ---- #18. Uptime ----
try {
    console.log(`Uptime: ${os.uptime()}s`);
} catch (err) {
    console.log(err);
}

//
console.log('---\n19. CPU count');
// ---- #19. CPU count ----
try {
    console.log(`CPU Count: ${os.cpus().length}`);
} catch (err) {
    console.log(err);
}

//
console.log('---\n20. Total Memory');
// ---- #20. Total Memory ----
try {
    console.log(`Total Memory: ${ (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2) } GB`);
} catch (err) {
    console.log(err);
}

//
console.log('---\n21. Free Memory');
// ---- #21. Free Memory ----
try {
    console.log(`Free Memory: ${ (os.freemem() / (1024 * 1024 * 1024)).toFixed(2) } GB`);
} catch (err) {
    console.log(err);
}

//
console.log('---\n22. User Info');
// ---- #22. User Info ----
try {
    const userInfo = os.userInfo();
    console.log(`Username: ${userInfo.username}`);
    console.log(`Home Directory: ${userInfo.homedir}`);
} catch (err) {
    console.log(err);
}

//
console.log('---\n23. Network Interfaces');
// ---- #23. Network Interfaces ----
try {
    const interfaces = os.networkInterfaces();
    console.log(`$Current IP: ${interfaces['Wi-Fi'] ? interfaces['Wi-Fi'][1].address : 'Not Available'}`);
} catch (err) {
    console.log(err);
}

//
console.log('---\n24. Temp Directory');
// ---- #24. Temp Directory ----
try {
    console.log(`Temp Directory: ${os.tmpdir()}`);
} catch (err) {
    console.log(err);
}

//
console.log('---\n25. Hostname');
// ---- #25. Hostname ----
try {
    console.log(`Hostname: ${os.hostname()}`);
} catch (err) {
    console.log(err);
}

//
console.log('---\n26. System Report');
// ---- #26. System Report ----
try {
    let info = `System Report:\n`;
    info += `Ram: ${ (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2) } GB\n`;
    info += `CPU: ${os.cpus()[0].model}\n`;
    info += `Platform: ${os.type()} ${os.release()}\n`;
    fs.writeFileSync('system_report.txt', info);
} catch (err) {
    console.log(err);
}

//
console.log('---\n27. Auto-Logger');
// ---- #27. Auto-Logger ----
try {
    setInterval(() => {
        fs.appendFileSync('log.txt', `System healthy\n`);
    }, 10000);
} catch (err) {
    console.log(err);
}

//
console.log('--- \n28. Memory Warning');
// ---- #28. Memory Warning ----
try {
    if (os.freemem() < os.totalmem() * 0.1) {
        fs.writeFileSync('warning.txt', 'Warning: Low Memory');
    } else {
        console.log('Memory status is good');
    }
} catch (err) {
    console.log(err);
}

//
console.log('---\n29. File Filter');
// ---- #29. File Filter ----
try {
    const files = fs.readdirSync('.');
    const txtFiles = files.filter(f => f.endsWith('.js'));
    txtFiles.forEach(f => console.log(f));
} catch (err) {
    console.log(err);
}

//
console.log('---\n30. Batch Rename');
// ---- #30. Batch Rename ----
try {
    let arr = [];
    for (let i = 1; i <= 5; i++) {
        let name = `file${i}`;
        fs.writeFileSync(`${name}.txt`, `This is ${name}.txt`);
        arr.push(name);
    }
    arr.forEach(f => {
        fs.renameSync(`${f}.txt`, `${f}.md`);
    });
} catch (err) {
    console.log(err);
}


console.log('----------------------------');