import { PatientCase } from './types';

export const DATASET: PatientCase[] = [
    {
        "id": 1,
        "status": "Moderate DDI",
        "metrics": {
            "jaccard": 0.54,
            "complexity": 0.9
        },
        "lists": {
            "gt": [
                "A12C", "N01A", "C03C", "A02B", "A02A", "B01A", "A01A", "A04A", "N05A", "N06A", "J01M", "A03F", "J01D", "N02A", "A06A", "C03D", "A07E", "C01B", "D07A", "N03A", "C07A", "M04A", "A07A", "C10A"
            ],
            "pred": [
                "A01A", "A02B", "A06A", "B05C", "A12C", "A07A", "N01A", "C07A", "C03C", "N02A", "B01A", "J01D", "N05A", "A04A", "C03D", "H04A"
            ],
            "correct": [
                "A01A", "N01A", "N05A", "A04A", "A12C", "B01A", "A07A", "J01D", "A06A", "C03C", "C07A", "C03D", "A02B", "N02A"
            ],
            "missed": [
                "J01M", "N03A", "D07A", "C10A", "C01B", "A03F", "N06A", "A07E", "M04A", "A02A"
            ],
            "extra": [
                "H04A", "B05C"
            ]
        },
        "safety": [
            {
                "drug_1": "C03C",
                "drug_2": "C03D",
                "severity": "Moderate"
            }
        ],
        "pillars": {
            "vulnerability": 0.9,
            "guidance_top": [
                "A12C", "A06A", "A02B", "B05C", "C03C"
            ],
            "guidance_score": 0.17
        }
    },
    {
        "id": 2,
        "status": "Moderate DDI",
        "metrics": {
            "jaccard": 0.71,
            "complexity": 0.88
        },
        "lists": {
            "gt": [
                "A01A", "A06A", "B05C", "A12C", "C01C", "A07A", "C07A", "N02B", "C03C", "B01A", "C09A", "C02D", "A04A", "C10A", "D07A", "R03A", "N02A", "A02B", "N03A", "C01B", "N05A", "R05C", "N07B", "A12B", "H04A", "N06A", "C08C", "M03B"
            ],
            "pred": [
                "N02B", "A01A", "A02B", "A06A", "B05C", "A12C", "A07A", "C07A", "C03C", "A12B", "N02A", "N06A", "A02A", "B01A", "C10A", "C01B", "C09A", "N03A", "A04A", "R03A", "N07B", "N05B", "R01A", "M03B", "H04A"
            ],
            "correct": [
                "N02B", "B05C", "C09A", "C01B", "B01A", "C03C", "N07B", "H04A", "A04A", "N06A", "M03B", "A06A", "A12B", "A02B", "A01A", "A12C", "C10A", "A07A", "C07A", "R03A", "N02A", "N03A"
            ],
            "missed": [
                "C01C", "N05A", "C02D", "R05C", "C08C", "D07A"
            ],
            "extra": [
                "N05B", "R01A", "A02A"
            ]
        },
        "safety": [
            {
                "drug_1": "N02B",
                "drug_2": "N02A",
                "severity": "Moderate"
            },
            {
                "drug_1": "A02B",
                "drug_2": "A02A",
                "severity": "Moderate"
            },
            {
                "drug_1": "A12C",
                "drug_2": "A12B",
                "severity": "Moderate"
            },
            {
                "drug_1": "C03C",
                "drug_2": "C09A",
                "severity": "Moderate"
            }
        ],
        "pillars": {
            "vulnerability": 0.87,
            "guidance_top": [
                "A06A", "C07A", "B01A", "N02B", "A02B"
            ],
            "guidance_score": 0.18
        }
    },
    {
        "id": 3,
        "status": "Moderate DDI",
        "metrics": {
            "jaccard": 0.61,
            "complexity": 0.74
        },
        "lists": {
            "gt": [
                "A12A", "B05C", "C01C", "N01A", "C07A", "N02B", "C03C", "A12C", "B01A", "A02B", "C01B", "A06A", "A12B", "C10A", "N02A", "C02D", "C08C", "A01A"
            ],
            "pred": [
                "N02B", "A01A", "A02B", "A06A", "B05C", "A12A", "A12C", "C01C", "A07A", "A10A", "N01A", "C07A", "C03C", "A12B", "C02D", "N02A", "J01M", "B01A", "C10A", "J01D", "N05A", "C08C", "C01D", "A04A", "R03A", "A03F", "R01A"
            ],
            "correct": [
                "C01C", "A12A", "N02B", "B05C", "N01A", "C10A", "C02D", "A12C", "B01A", "C03C", "A06A", "A12B", "C07A", "A02B", "A01A", "C08C", "N02A"
            ],
            "missed": [
                "C01B"
            ],
            "extra": [
                "J01M", "R01A", "N05A", "A04A", "A03F", "A10A", "C01D", "A07A", "J01D", "R03A"
            ]
        },
        "safety": [
            {
                "drug_1": "N02B",
                "drug_2": "N02A",
                "severity": "Moderate"
            },
            {
                "drug_1": "A12A",
                "drug_2": "A12C",
                "severity": "Moderate"
            },
            {
                "drug_1": "A12A",
                "drug_2": "A12B",
                "severity": "Moderate"
            },
            {
                "drug_1": "A12C",
                "drug_2": "A12B",
                "severity": "Moderate"
            },
            {
                "drug_1": "C01C",
                "drug_2": "C01D",
                "severity": "Moderate"
            },
            {
                "drug_1": "A10A",
                "drug_2": "C07A",
                "severity": "Moderate"
            },
            {
                "drug_1": "J01M",
                "drug_2": "J01D",
                "severity": "Minor"
            }
        ],
        "pillars": {
            "vulnerability": 0.84,
            "guidance_top": [
                "B05C", "C07A", "A06A", "C03C", "A12C"
            ],
            "guidance_score": 0.28
        }
    },
    {
        "id": 4,
        "status": "Major DDI",
        "metrics": {
            "jaccard": 0.54,
            "complexity": 0.88
        },
        "lists": {
            "gt": [
                "A06A", "N02B", "A12C", "B01A", "A02B", "R05C", "N02A", "R01A", "R03A", "A04A", "D04A", "A07E", "N03A", "N05C", "A12B", "M03B", "D07A", "N06A", "N04B"
            ],
            "pred": [
                "N02B", "A01A", "A02B", "A06A", "B05C", "A12C", "M01A", "C03C", "A12B", "N02A", "N06A", "A02A", "B01A", "C01B", "J01D", "N03A", "A04A", "R03A", "R05C", "R01A", "C01E", "D04A", "M03B", "R03D"
            ],
            "correct": [
                "R01A", "N02B", "A04A", "N06A", "D04A", "B01A", "R05C", "M03B", "A06A", "A12B", "N02A", "A02B", "R03A", "A12C", "N03A"
            ],
            "missed": [
                "N05C", "N04B", "D07A", "A07E"
            ],
            "extra": [
                "B05C", "C01B", "R03D", "J01D", "M01A", "C03C", "C01E", "A01A", "A02A"
            ]
        },
        "safety": [
            {
                "drug_1": "N02B",
                "drug_2": "N02A",
                "severity": "Moderate"
            },
            {
                "drug_1": "A02B",
                "drug_2": "A02A",
                "severity": "Moderate"
            },
            {
                "drug_1": "A12C",
                "drug_2": "A12B",
                "severity": "Moderate"
            },
            {
                "drug_1": "M01A",
                "drug_2": "B01A",
                "severity": "Major"
            },
            {
                "drug_1": "C01B",
                "drug_2": "C01E",
                "severity": "Moderate"
            },
            {
                "drug_1": "R03A",
                "drug_2": "R03D",
                "severity": "Moderate"
            }
        ],
        "pillars": {
            "vulnerability": 0.85,
            "guidance_top": [
                "N02A", "A06A", "B01A", "A12C", "N02B"
            ],
            "guidance_score": 0.26
        }
    },
    {
        "id": 5,
        "status": "Moderate DDI",
        "metrics": {
            "jaccard": 0.58,
            "complexity": 0.68
        },
        "lists": {
            "gt": [
                "C07A", "N02B", "A12C", "A02A", "B01A", "A02B", "A06A", "C02D", "A12B", "C10A", "A01A", "A04A", "C09A", "N02A", "M04A", "B05C", "C03A", "N06A", "C05A"
            ],
            "pred": [
                "N02B", "A01A", "A02B", "A06A", "C07A", "A12B", "N02A", "N06A", "B01A", "C10A", "C09A"
            ],
            "correct": [
                "N02B", "C09A", "C10A", "N06A", "B01A", "A06A", "A12B", "C07A", "A01A", "A02B", "N02A"
            ],
            "missed": [
                "A12C", "B05C", "A04A", "C02D", "C05A", "C03A", "M04A", "A02A"
            ],
            "extra": []
        },
        "safety": [
            {
                "drug_1": "N02B",
                "drug_2": "N02A",
                "severity": "Moderate"
            }
        ],
        "pillars": {
            "vulnerability": 0.78,
            "guidance_top": [
                "C07A", "C10A", "N02B", "B01A", "A06A"
            ],
            "guidance_score": 0.26
        }
    }
];