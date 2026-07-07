/**
 * 模拟数据 - Mock API
 * 可替换为真实后端API端点
 */

const MOCK_DATA = {
    majors: [
        {
            id: 'chemical-engineering',
            name: '化学工程',
            emoji: '🧪',
            description: '化学工程专业致力于培养具有深厚理论基础和强实践能力的工程师。',
            faculty: 52,
            students: 1850,
            established: 1956
        },
        {
            id: 'material-science',
            name: '材料科学',
            emoji: '⚗️',
            description: '材料科学专业研究新材料的设计、制造和应用。',
            faculty: 38,
            students: 1200,
            established: 1982
        },
        {
            id: 'bioengineering',
            name: '生物工程',
            emoji: '🧬',
            description: '生物工程专业应用生物科学和工程技术解决实际问题。',
            faculty: 31,
            students: 980,
            established: 2001
        },
        {
            id: 'data-science',
            name: '数据科学',
            emoji: '📊',
            description: '数据科学专业培养具备数据分析和机器学习能力的专业人才。',
            faculty: 28,
            students: 650,
            established: 2019
        }
    ],

    employment_data: {
        'chemical-engineering': {
            years: ['2023年', '2024年', '2025年'],
            avgSalary: [10.2, 11.8, 12.5],
            employmentRate: [92, 93.5, 95.2],
            matching: [82, 85, 88]
        },
        'material-science': {
            years: ['2023年', '2024年', '2025年'],
            avgSalary: [9.8, 10.9, 11.8],
            employmentRate: [90, 91.8, 93.8],
            matching: [79, 82, 85]
        },
        'bioengineering': {
            years: ['2023年', '2024年', '2025年'],
            avgSalary: [9.5, 10.5, 11.2],
            employmentRate: [88, 89.8, 91.5],
            matching: [76, 80, 82]
        },
        'data-science': {
            years: ['2023年', '2024年', '2025年'],
            avgSalary: [12.0, 13.5, 14.8],
            employmentRate: [94, 95.2, 96.5],
            matching: [87, 88.5, 90]
        }
    },

    difficulty_data: {
        'chemical-engineering': {
            courses: ['理论深度', '实验复杂度', '计算难度', '工程应用', '综合设计'],
            values: [4.2, 4.1, 3.9, 4.5, 4.3]
        },
        'material-science': {
            courses: ['理论深度', '实验复杂度', '计算难度', '工程应用', '综合设计'],
            values: [4.0, 4.3, 3.7, 4.2, 4.1]
        },
        'bioengineering': {
            courses: ['理论深度', '实验复杂度', '计算难度', '工程应用', '综合设计'],
            values: [4.1, 4.4, 3.8, 4.0, 4.2]
        },
        'data-science': {
            courses: ['理论深度', '实验复杂度', '计算难度', '工程应用', '综合设计'],
            values: [4.4, 3.9, 4.5, 4.3, 4.4]
        }
    },

    satisfaction_data: {
        'chemical-engineering': {
            categories: ['总体满意度', '教学质量', '实践机会'],
            values_2023: [4.2, 4.1, 3.9],
            values_2024: [4.4, 4.3, 4.1],
            values_2025: [4.6, 4.5, 4.3]
        },
        'material-science': {
            categories: ['总体满意度', '教学质量', '实践机会'],
            values_2023: [4.0, 3.9, 3.7],
            values_2024: [4.2, 4.1, 3.9],
            values_2025: [4.4, 4.3, 4.1]
        },
        'bioengineering': {
            categories: ['总体满意度', '教学质量', '实践机会'],
            values_2023: [3.9, 3.8, 3.6],
            values_2024: [4.1, 4.0, 3.9],
            values_2025: [4.3, 4.2, 4.1]
        },
        'data-science': {
            categories: ['总体满意度', '教学质量', '实践机会'],
            values_2023: [4.4, 4.3, 4.2],
            values_2024: [4.6, 4.5, 4.4],
            values_2025: [4.7, 4.6, 4.5]
        }
    },

    summary_stats: {
        'chemical-engineering': {
            employmentRate: 95.2,
            avgSalary: 12.5,
            satisfaction: 4.6,
            matching: 88,
            totalGraduates: 2850,
            topEmployer: '中国石油'
        },
        'material-science': {
            employmentRate: 93.8,
            avgSalary: 11.8,
            satisfaction: 4.4,
            matching: 85,
            totalGraduates: 1950,
            topEmployer: '宝钢集团'
        },
        'bioengineering': {
            employmentRate: 91.5,
            avgSalary: 11.2,
            satisfaction: 4.3,
            matching: 82,
            totalGraduates: 1450,
            topEmployer: '华大基因'
        },
        'data-science': {
            employmentRate: 96.5,
            avgSalary: 14.8,
            satisfaction: 4.7,
            matching: 90,
            totalGraduates: 920,
            topEmployer: '阿里巴巴'
        }
    }
};

/**
 * API 模拟接口
 */
class API {
    /**
     * 获取所有专业
     */
    static async getMajorsList() {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(MOCK_DATA.majors);
            }, 200);
        });
    }

    /**
     * 获取专业详情
     */
    static async getMajorDetail(majorId) {
        return new Promise(resolve => {
            setTimeout(() => {
                const major = MOCK_DATA.majors.find(m => m.id === majorId);
                if (major) {
                    resolve({
                        ...major,
                        employment: MOCK_DATA.employment_data[majorId],
                        difficulty: MOCK_DATA.difficulty_data[majorId],
                        satisfaction: MOCK_DATA.satisfaction_data[majorId],
                        stats: MOCK_DATA.summary_stats[majorId]
                    });
                } else {
                    resolve(null);
                }
            }, 300);
        });
    }

    /**
     * 获取就业数据
     */
    static async getEmploymentData(majorId) {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(MOCK_DATA.employment_data[majorId] || null);
            }, 150);
        });
    }

    /**
     * 获取课程难度数据
     */
    static async getDifficultyData(majorId) {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(MOCK_DATA.difficulty_data[majorId] || null);
            }, 150);
        });
    }

    /**
     * 获取学生满意度数据
     */
    static async getSatisfactionData(majorId) {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(MOCK_DATA.satisfaction_data[majorId] || null);
            }, 150);
        });
    }

    /**
     * 获取统计摘要
     */
    static async getSummaryStats(majorId) {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(MOCK_DATA.summary_stats[majorId] || null);
            }, 100);
        });
    }

    /**
     * 批量获取多个专业的数据
     */
    static async getMultipleMajorsData(majorIds) {
        return new Promise(resolve => {
            setTimeout(() => {
                const results = majorIds.map(id => ({
                    ...MOCK_DATA.majors.find(m => m.id === id),
                    stats: MOCK_DATA.summary_stats[id]
                }));
                resolve(results);
            }, 400);
        });
    }

    /**
     * 搜索专业
     */
    static async searchMajors(keyword) {
        return new Promise(resolve => {
            setTimeout(() => {
                const results = MOCK_DATA.majors.filter(major =>
                    major.name.includes(keyword) || major.description.includes(keyword)
                );
                resolve(results);
            }, 200);
        });
    }

    /**
     * 获取就业排名（按就业率）
     */
    static async getEmploymentRanking() {
        return new Promise(resolve => {
            setTimeout(() => {
                const ranking = MOCK_DATA.majors.map(major => ({
                    ...major,
                    employmentRate: MOCK_DATA.summary_stats[major.id].employmentRate
                })).sort((a, b) => b.employmentRate - a.employmentRate);
                resolve(ranking);
            }, 200);
        });
    }

    /**
     * 获取薪资排名
     */
    static async getSalaryRanking() {
        return new Promise(resolve => {
            setTimeout(() => {
                const ranking = MOCK_DATA.majors.map(major => ({
                    ...major,
                    avgSalary: MOCK_DATA.summary_stats[major.id].avgSalary
                })).sort((a, b) => b.avgSalary - a.avgSalary);
                resolve(ranking);
            }, 200);
        });
    }

    /**
     * 获取满意度排名
     */
    static async getSatisfactionRanking() {
        return new Promise(resolve => {
            setTimeout(() => {
                const ranking = MOCK_DATA.majors.map(major => ({
                    ...major,
                    satisfaction: MOCK_DATA.summary_stats[major.id].satisfaction
                })).sort((a, b) => b.satisfaction - a.satisfaction);
                resolve(ranking);
            }, 200);
        });
    }

    /**
     * 获取对标数据（与其他高校比较）
     */
    static async getBenchmarkData(majorId) {
        return new Promise(resolve => {
            setTimeout(() => {
                const major = MOCK_DATA.majors.find(m => m.id === majorId);
                if (major) {
                    // 模拟与其他高校对标的数据
                    resolve({
                        ourSchool: MOCK_DATA.summary_stats[majorId],
                        industryAverage: {
                            employmentRate: 88.5,
                            avgSalary: 10.8,
                            satisfaction: 4.0
                        },
                        topSchools: {
                            employmentRate: 97.5,
                            avgSalary: 15.2,
                            satisfaction: 4.8
                        }
                    });
                } else {
                    resolve(null);
                }
            }, 250);
        });
    }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { API, MOCK_DATA };
}