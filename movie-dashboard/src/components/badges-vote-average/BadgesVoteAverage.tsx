import React from 'react'
import './BadgesVoteAverage.css';

const BadgesVoteAverage = ({ vote }: { vote: { voteAverage: number } }) => {

  const voteAverage = vote?.voteAverage ?? 10;
  const radius = 20;
  const stroke = 4;
  const normalizedRadius = radius - stroke * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset =
    circumference - (voteAverage / 10) * circumference;

  return (
    <div className="badge-wrapper">
    <svg height={radius * 2} width={radius * 2}>
        <circle
            stroke="#e6e6e6"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
        />
        <circle
            stroke="#00c853"
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
        />
    </svg>
    <div className="badge-text">
        {Math.round(voteAverage * 10)}<span className="superscript">%</span>
    </div>
</div>
  )
}

export default BadgesVoteAverage