import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const packageDef = protoLoader.loadSync("calulator.proto");
const grpcObject = grpc.loadPackageDefinition(packageDef).calculator;

function hitungluaspersegi(call, callback){
    const{a, b} = call.request;
    callback(null, { result: a*a*a});
}

function hitungluaspersegipanjang(call, callback){
    const{a, b} = call.request;
    callback(null, { result: a*b});
}

function hitungluassegitiga(call, callback){
    const{a, b} = call.request;
    callback(null, { result: 1/2*a*b});
}

function hitungluaslingkaran(call, callback){
    const{a, b} = call.request;
    callback(null, { result: 22/7*a/2});
}

const server = new grpc.Server();
server.addService(grpcObject.Calculator.service), {
    hitungluaspersegi: hitungluaspersegi,
    hitungluaspersegipanjang: hitungluaspersegipanjang,
    hitungluassegitiga: hitungluassegitiga,
    hitungluaslingkaran: hitungluaslingkaran,
};

server.bindAsync(
    "0.0.0.0:50051",
    grpc.ServerCredentials.createInsecure(),
    () => {
        console.log("gRPC server running di port 50051");
        server.start();
    }
);