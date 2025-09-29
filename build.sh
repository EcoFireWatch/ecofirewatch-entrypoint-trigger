mkdir ./dist/iot-transaction-trigger

mv ./dist/bundle.js ./dist/iot-transaction-trigger
cp -r ./node_modules ./dist/iot-transaction-trigger

zip -r ./iot-transaction-trigger.zip ./dist/iot-transaction-trigger