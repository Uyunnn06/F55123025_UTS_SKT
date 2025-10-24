import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import readline from "node:readline/promises";

async function main() {
    const packageDef = protoLoader.loadSync("calculator.proto");
    const grpcObject = grpc.loadPackageDefinition(packageDef);
    const client = new grpcObject.calculator.Calculator(
        "localhost:50051",
        grpc.credentials.createInsecure()
    );

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    console.log("1. hitungluaspersegi\n2. hitungluaspersegipanjang\n3. hitungluassegitiga\n4. hitungluaslingkaran\n5.");
    const option = await rl.question("Pilih method yang ingin dijalankan (1-4): ");

    switch (option) {
        case "1": {
            const a = parseInt(await rl.question("Masukkan angka pertama: "));
            client.hitungluaspersegi({ a }, (err, res) => {
                if (err) console.error(err);
                else console.log("Hasil Luas Persegi:", res.result);
            });
            break;
        }
        case "2": {
            const a = parseInt(await rl.question("Masukkan angka pertama: "));
            const b = parseInt(await rl.question("Masukkan angka kedua: "));
            client.hitungluaspersegipnajang({ a, b }, (err, res) => {
                if (err) console.error(err);
                else console.log("Hasil Luas Persegi Panjang:", res.result);
            });
            break;
        }
        case "3": {
            const a = parseInt(await rl.question("Masukkan angka pertama: "));
            const b = parseInt(await rl.question("Masukkan angka kedua: "));
            client.hitungluassegitiga({ k: 1/2, a, b }, (err, res) => {
                if (err) console.error(err);
                else console.log("Hasil Luas Persegi Panjang:", res.result);
            });
            break;
        }
        case "4": {
            const a = parseInt(await rl.question("Masukkan angka pertama: "));
            client.hitungluaslingkaran({ a }, (err, res) => {
                if (err) console.error(err);
                else console.log("Hasil Luas Lingkaran:", res.result);
            });
            break;
        }
        default:
            console.log("Pilihan tidak valid");
    }

    rl.close();
}

main();
