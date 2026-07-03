require('dotenv').config();
const { Camunda8 } = require('@camunda8/sdk');

// SDK secara otomatis akan membaca kredensial dari file .env
const c8 = new Camunda8();
const zbc = c8.getZeebeGrpcApiClient();

async function main() {
    console.log("Mempersiapkan koneksi ke Camunda 8...");

    // Worker untuk Proses A
    zbc.createWorker({
        taskType: 'process-a',
        taskHandler: (job) => {
            console.log(`[Proses A] Mengerjakan tugas untuk instance: ${job.processInstanceKey}`);
            
            // Logic Proses A ditaruh di sini (misal panggil API atau query database)
            
            return job.complete({ 
                pesanA: "Proses A berhasil dikerjakan" 
            });
        }
    });

    // Worker untuk Proses B
    zbc.createWorker({
        taskType: 'process-b',
        taskHandler: (job) => {
            console.log(`[Proses B] Mengerjakan tugas untuk instance: ${job.processInstanceKey}`);
            
            // Logic Proses B ditaruh di sini
            
            return job.complete({ 
                pesanB: "Proses B berhasil dikerjakan" 
            });
        }
    });

    // Worker untuk Proses C
    zbc.createWorker({
        taskType: 'process-c',
        taskHandler: (job) => {
            console.log(`[Proses C] Mengerjakan tugas untuk instance: ${job.processInstanceKey}`);
            
            // Logic Proses C ditaruh di sini
            
            return job.complete({ 
                pesanC: "Proses C berhasil dikerjakan" 
            });
        }
    });

    // Worker untuk Proses D
    zbc.createWorker({
        taskType: 'process-d',
        taskHandler: (job) => {
            console.log(`[Proses D] Mengerjakan tugas untuk instance: ${job.processInstanceKey}`);
            
            // Logic Proses D ditaruh di sini
            
            return job.complete({ 
                pesanD: "Proses D berhasil dikerjakan" 
            });
        }
    });

    console.log("Semua Worker telah berjalan dan siap mengambil tugas dari Camunda...");
}

main().catch(console.error);
