import { handler } from './index'

const awsApigatewayEvent = {
    resource: "/{proxy+}",
    path: "/my/resource/path",
    httpMethod: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        temperature: 26.16,
        airHumidity: 60.91,
        soilHumidity: 39.7,
        co2: 2.25,
        airQuality: 8.13,
        windSpeed: 4.8,
        windDirection: 1.13,
        insertDate: "2025-09-17T21:51:27.076219"
    })
}

handler(awsApigatewayEvent);