export default function TableSkeleton() {
    const rows = Array.from({ length: 6 });

    return (
        <div style={{ marginTop: 20 }}>
            <table
                style={{
                    width: "100%",
                    borderCollapse: "collapse",
                }}
            >
                <thead>
                <tr>
                    {Array.from({ length: 6 }).map((_, i) => (
                        <th
                            key={i}
                            style={{
                                padding: 10,
                                borderBottom: "1px solid #ccc",
                            }}
                        >
                            <div
                                style={{
                                    height: 12,
                                    width: "70%",
                                    background: "#e0e0e0",
                                    borderRadius: 4,
                                    animation: "pulse 1.2s infinite",
                                }}
                            />
                        </th>
                    ))}
                </tr>
                </thead>

                <tbody>
                {rows.map((_, i) => (
                    <tr key={i}>
                        {Array.from({ length: 6 }).map((_, j) => (
                            <td
                                key={j}
                                style={{
                                    padding: 12,
                                    borderBottom: "1px solid #eee",
                                }}
                            >
                                <div
                                    style={{
                                        height: 12,
                                        width:
                                            j === 0
                                                ? "80%"
                                                : "60%",
                                        background: "#e0e0e0",
                                        borderRadius: 4,
                                        animation:
                                            "pulse 1.2s infinite",
                                    }}
                                />
                            </td>
                        ))}
                    </tr>
                ))}
                </tbody>
            </table>

            <style>
                {`
                @keyframes pulse {
                    0% { opacity: 1; }
                    50% { opacity: 0.4; }
                    100% { opacity: 1; }
                }
                `}
            </style>
        </div>
    );
}