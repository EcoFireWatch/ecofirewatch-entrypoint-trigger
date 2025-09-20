export class CsvBuilder {
    static build(data: any[]): string {
        console.log({event: "CsvBuilder.build", detail: "Process Started", data});
        if (data.length === 0) return '';

        const headers = Object.keys(data[0]);
        const csvRows = data.map(row => 
            headers.map(header => JSON.stringify(row[header], replacer)).join(',')
        );
        
        const file = [headers.join(','), ...csvRows].join('\n');
        console.log({event: "CsvBuilder.build", detail: "Process Started", file});
        return file
    }
}

function replacer(key: string, value: any) {
    return value === null ? '' : value;
}