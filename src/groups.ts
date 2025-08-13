interface GroupData {
    code: string;
    d1: number;
    d2: number;
    d3: number;
    average: number;
}

class GroupAnalyzer {
    private groups: GroupData[];

    constructor() {
        this.groups = [
            { code: 'A', d1: 10, d2: 5, d3: 0, average: 0 },
            { code: 'B', d1: 4, d2: 8, d3: 0, average: 0 },
            { code: 'C', d1: 2, d2: 6, d3: 0, average: 0 },
            { code: 'D', d1: 3, d2: 9, d3: 0, average: 0 },
            { code: 'E', d1: 1, d2: 5, d3: 0, average: 0 }
        ];
    }

    private calculateAverages(): void {
        this.groups.forEach(group => {
            group.d3 = (group.d1 + group.d2) / 2;
            group.average = (group.d1 + group.d2 + group.d3) / 3;
        });
    }

    private findBestGroup(): GroupData {
        return this.groups.reduce((prev, current) => 
            prev.average > current.average ? prev : current
        );
    }

    public analyzeGroups(): void {
        this.calculateAverages();
        const bestGroup = this.findBestGroup();

        this.groups.forEach(group => {
            console.log(`El grupo ${group.code} tiene un promedio de ${(group.average).toFixed(2)}`);
        });
        console.log(`\nEl grupo con el mayor promedio es: ${bestGroup.code} con ${(bestGroup.average).toFixed(2)}`);
    }
}

const analyzer = new GroupAnalyzer();
analyzer.analyzeGroups();
