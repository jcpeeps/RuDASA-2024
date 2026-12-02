import React from 'react'
import { PROVINCE_COLOURS, KeyPin, fmt } from './memberMapParts'

const NOTE = "The number on each pin is the member count. Pins marked <5 are facilities with fewer than 5 members."
const DARK = "#212529"

// The KEY. On desktop it floats over the map, on phones it sits under the map (phone = true).
export default function MemberMapKey({ provinces, grandTotal, province, setProvince, phone }) {
    const pctOf = (total) => total === null ? "" : (total / grandTotal * 100).toFixed(1) + "%"

    // Desktop rows (unchanged)
    const rows = provinces.map(({ name, total }) => {
        const pct = total === null ? "" : ", " + pctOf(total)
        return (
            <button
                key={name}
                type="button"
                onClick={() => setProvince(province === name ? "All" : name)}
                className="btn btn-link p-0 d-flex align-items-center text-start text-decoration-none text-dark"
                style={{ gap: 8, fontWeight: province === name ? 700 : 400 }}
            >
                <KeyPin colour={PROVINCE_COLOURS[name] || "#2e9e6f"} />
                <span>{name} ({fmt(total)}{pct})</span>
            </button>
        )
    })

    if (phone) {
        // Phone rows: province name on top, count and percentage underneath, two columns
        const phoneRows = provinces.map(({ name, total }) => (
            <button
                key={name}
                type="button"
                onClick={() => setProvince(province === name ? "All" : name)}
                className="btn btn-link p-0 d-flex align-items-center text-start text-decoration-none"
                style={{ gap: 8, lineHeight: 1.25 }}
            >
                <KeyPin colour={PROVINCE_COLOURS[name] || "#2e9e6f"} />
                <span style={{ color: DARK, fontSize: "0.85rem", fontWeight: province === name ? 700 : 400 }}>
                    {name}
                    <br />
                    <span style={{ color: DARK, fontSize: "0.75rem", fontWeight: 400, opacity: 0.7 }}>
                        {fmt(total)}{total === null ? "" : " \u00B7 " + pctOf(total)}
                    </span>
                </span>
            </button>
        ))

        return (
            <div className="d-md-none mt-3">
                <div className="fw-bold text-muted mb-2" style={{ letterSpacing: 1, fontSize: "0.75rem" }}>
                    KEY (TAP A PROVINCE TO FILTER)
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 12px" }}>{phoneRows}</div>
                <div className="text-muted mt-2" style={{ fontSize: "0.75rem" }}>{NOTE}</div>
            </div>
        )
    }

    return (
        <div
            className="d-none d-md-block"
            style={{
                position: "absolute", top: 12, right: 12, zIndex: 1000,
                background: "#fff", borderRadius: 12, padding: "14px 18px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.18)", fontSize: "0.9rem",
                maxHeight: "calc(100% - 24px)", overflowY: "auto"
            }}
        >
            <div className="fw-bold text-muted mb-2" style={{ letterSpacing: 1, fontSize: "0.75rem" }}>KEY</div>
            <div className="d-flex flex-column" style={{ gap: 8 }}>{rows}</div>
            <div className="text-muted mt-3" style={{ fontSize: "0.75rem", maxWidth: 210 }}>{NOTE}</div>
        </div>
    )
}
