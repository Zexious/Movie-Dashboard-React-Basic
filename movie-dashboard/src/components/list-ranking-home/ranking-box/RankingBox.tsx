import React from 'react';
import { PopularMovieTv } from '../../../model/popular';
import './RankingBox.css';

interface RankingBoxProps {
  title: string;
  items: (PopularMovieTv & { type: 'movie' | 'tv' })[];
}

const RankingBox: React.FC<RankingBoxProps> = ({ title, items }) => {
  return (
    <div className="ranking-box">
      <h2 className="ranking-title">{title}</h2>
      {items.map((item, index) => (
        <div key={`${item.type}-${item.id}`} className="ranking-list">
          <span className="ranking-num">{index + 1}</span>
          <h1 className="ranking-name">{item.name || item.title}</h1>
          <span className="ranking-type">{item.type === 'movie' ? '🎬' : '📺'}</span>
        </div>
      ))}
    </div>
  );
};

export default RankingBox;
