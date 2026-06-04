interface Props {
    stale: boolean;
}

export default function StaleBadge({ stale }: Props) {
    return stale ? (
        <span style={{ color: "red", fontWeight: "bold" }}>STALE</span>
    ) : (
        <span style={{ color: "green" }}>ACTIVE</span>
    );
}