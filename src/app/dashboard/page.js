'use client'
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useSelector, useDispatch } from "react-redux";
import { fetchUser } from '../../redux/user/userdata';
import { FiUpload, FiFile, FiMessageSquare, FiCalendar, FiRefreshCw, FiEdit2, FiTrash2, FiX, FiSave } from 'react-icons/fi';

export default function FileActivityDashboard() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    totalFiles: 0,
    totalSize: 0,
    last7Days: 0
  });
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editedData, setEditedData] = useState({
    fileName: '',
    msg: ''
  });

  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);

  useEffect(() => {
    if (user.status === "idle") {
      dispatch(fetchUser());
    }
  }, [dispatch, user.status]);

  useEffect(() => {
    if (user.email) {
      fetchActivities();
    }
  }, [user.email]);

  const fetchActivities = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/getdata', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: user.email }),
      });

      if (response.ok) {
        const result = await response.json();
        setActivities(result.data || []);
        calculateStats(result.data || []);
      } else {
        throw new Error('Failed to fetch data');
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (data) => {
    const totalSizeMB = data.reduce((sum, item) => sum + (item.fileSize || 0), 0) / (1024 * 1024);
    const last7DaysCount = data.filter(item => {
      const itemDate = new Date(item.time);
      return itemDate > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    }).length;

    setStats({
      totalFiles: data.length,
      totalSize: totalSizeMB.toFixed(2),
      last7Days: last7DaysCount
    });
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return '0 Bytes';
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return parseFloat((bytes / Math.pow(1024, i)).toFixed(2) + ' ' + sizes[i]);
  };

  const formatDateTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  const handleRowDoubleClick = (activity) => {
    setSelectedActivity(activity);
    setEditedData({
      fileName: activity.fileName || '',
      msg: activity.msg || ''
    });
    setEditMode(false);
  };

  const handleEdit = () => {
    setEditMode(true);
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditedData({
      fileName: selectedActivity.fileName || '',
      msg: selectedActivity.msg || ''
    });
  };

  const handleSave = async () => {
    try {
      const response = await fetch('/api/updateActivity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedActivity._id,
          fileName: editedData.fileName,
          msg: editedData.msg
        }),
      });

      const result = await response.json();

      if (response.ok) {
        toast.success('Activity updated successfully');
        // Update local state
        const updatedActivities = activities.map(activity =>
          activity._id === selectedActivity._id ?
            { ...activity, fileName: editedData.fileName, msg: editedData.msg } :
            activity
        );
        setActivities(updatedActivities);
        setSelectedActivity(null);
        setEditMode(false);
      } else {
        throw new Error(result.error || 'Failed to update activity');
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this activity?')) return;

    try {
      const response = await fetch('/api/deleteActivity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: selectedActivity._id }),
      });

      const result = await response.json();

      if (response.ok) {
        toast.success('Activity deleted successfully');
        // Update local state
        const filteredActivities = activities.filter(
          activity => activity._id !== selectedActivity._id
        );
        setActivities(filteredActivities);
        setSelectedActivity(null);
        // Recalculate stats
        calculateStats(filteredActivities);
      } else {
        throw new Error(result.error || 'Failed to delete activity');
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedData(prev => ({
      ...prev,
      [name]: value
    }));
  };


  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">File Activity Dashboard</h1>
          <p className="text-gray-600">Track all your file uploads and messages</p>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100 text-blue-600 mr-4">
                <FiFile size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Files</p>
                <p className="text-2xl font-bold">{stats.totalFiles}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100 text-green-600 mr-4">
                <FiUpload size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Storage Used</p>
                <p className="text-2xl font-bold">{stats.totalSize} MB</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100 text-purple-600 mr-4">
                <FiCalendar size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Last 7 Days</p>
                <p className="text-2xl font-bold">{stats.last7Days}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Recent Activities</h2>
            <button
              onClick={fetchActivities}
              disabled={loading}
              className="flex items-center text-sm text-blue-600 hover:text-blue-800"
            >
              <FiRefreshCw className={`mr-1 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="p-8 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-200 border-t-blue-500"></div>
              <p className="mt-2 text-gray-600">Loading activities...</p>
            </div>
          ) : activities.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No file activities found
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">File</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Message</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {activities.map((activity, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <FiFile className="flex-shrink-0 h-5 w-5 text-gray-400 mr-2" />
                          <div className="text-sm font-medium text-gray-900 truncate max-w-xs">
                            {activity.fileName || 'Untitled'}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 truncate max-w-xs">
                          {activity.msg || '-'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatFileSize(activity.fileSize)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDateTime(activity.time)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {loading ? (
          <div className="p-8 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-200 border-t-blue-500"></div>
            <p className="mt-2 text-gray-600">Loading activities...</p>
          </div>
        ) : activities.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No file activities found
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">File</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Message</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {activities.map((activity) => (
                  <tr 
                    key={activity._id} 
                    className="hover:bg-gray-50 cursor-pointer"
                    onDoubleClick={() => handleRowDoubleClick(activity)}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <FiFile className="flex-shrink-0 h-5 w-5 text-gray-400 mr-2" />
                        <div className="text-sm font-medium text-gray-900 truncate max-w-xs">
                          {activity.fileName || 'Untitled'}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 truncate max-w-xs">
                        {activity.msg || '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatFileSize(activity.fileSize)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDateTime(activity.time)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Activity Detail Modal */}
      {selectedActivity && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-800">File Details</h3>
              <button 
                onClick={() => setSelectedActivity(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="p-6">
              {editMode ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">File Name</label>
                    <input
                      type="text"
                      name="fileName"
                      value={editedData.fileName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea
                      name="msg"
                      value={editedData.msg}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="3"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">File Name</p>
                    <p className="text-gray-900">{selectedActivity.fileName || 'Untitled'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Message</p>
                    <p className="text-gray-900 whitespace-pre-wrap">{selectedActivity.msg || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">File Size</p>
                    <p className="text-gray-900">{formatFileSize(selectedActivity.fileSize)}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Uploaded</p>
                    <p className="text-gray-900">{formatDateTime(selectedActivity.time)}</p>
                  </div>
                  {selectedActivity.filePath && (
                    <div>
                      <p className="text-sm font-medium text-gray-500">File URL</p>
                      <a 
                        href={selectedActivity.filePath} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline break-all"
                      >
                        {selectedActivity.filePath}
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="p-4 border-t border-gray-200 flex justify-end space-x-3">
              {editMode ? (
                <>
                  <button
                    onClick={handleCancelEdit}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center"
                  >
                    <FiSave className="mr-2" />
                    Save
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleDelete}
                    className="px-4 py-2 border border-red-500 text-red-500 rounded-md hover:bg-red-50 flex items-center"
                  >
                    <FiTrash2 className="mr-2" />
                    Delete
                  </button>
                  <button
                    onClick={handleEdit}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center"
                  >
                    <FiEdit2 className="mr-2" />
                    Edit
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && activities.length === 0 && (
        <div className="mt-8 text-center py-12 bg-gray-50 rounded-xl">
          <FiUpload className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-lg font-medium text-gray-900">No file activities yet</h3>
          <p className="mt-1 text-sm text-gray-500">Upload your first file to get started</p>
        </div>
      )}
    </div>
  );
}
  