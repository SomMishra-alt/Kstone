import React from 'react';
import { FaGraduationCap, FaCode, FaBriefcase, FaComments } from 'react-icons/fa';

const ICON_MAP = {
  graduation: FaGraduationCap,
  code: FaCode,
  briefcase: FaBriefcase,
  comments: FaComments
};

const DepartmentIcon = ({ iconKey, size = 22, className = '' }) => {
  const IconComponent = ICON_MAP[iconKey] || FaGraduationCap;
  return <IconComponent size={size} className={className} />;
};

export default DepartmentIcon;
