
import { useEffect, useMemo, useState } from 'react'
import {
  Plus, Pencil, Trash2, Upload, X, ImagePlus,
  Search, Car, Users, Wind,
  CheckCircle, XCircle, RefreshCw, Camera, Save,
} from 'lucide-react'
import API_URL from '../services/api'

const emptyForm = {
  name: '',
  category: 'Car',
  description: '',
  seatingCapacity: '',
  airConditioned: 'Not specified',
  facilities: '',
  available: true,
}

function AdminVehicles() {
  const [vehicles, setVehicles] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [selectedVehicle, setSelectedVehicle] = useState(null)
  const [selectedFiles, setSelectedFiles] = useState([])
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(false)
  const [message, setMessage] = useState('')
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')

  const token = localStorage.getItem('adminToken')

  const headers = {
    Authorization: `Bearer ${token}`,
  }

  const fetchVehicles = async () => {
    setFetching(true)

    try {
      const response = await fetch(
        `${API_URL}/api/vehicles/admin/all`,
        { headers }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch vehicles')
      }

      const vehicleList = Array.isArray(data) ? data : data.data || []
      setVehicles(vehicleList)

      return vehicleList
    } catch (error) {
      setMessage(error.message)
      return []
    } finally {
      setFetching(false)
    }
  }

  useEffect(() => {
    fetchVehicles()
  }, [])

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((vehicle) => {
      const matchesSearch =
        vehicle.name?.toLowerCase().includes(search.toLowerCase()) ||
        vehicle.category?.toLowerCase().includes(search.toLowerCase())

      const matchesCategory =
        categoryFilter === 'All' ||
        vehicle.category === categoryFilter

      return matchesSearch && matchesCategory
    })
  }, [vehicles, search, categoryFilter])

  const availableCount = vehicles.filter((v) => v.available).length
  const unavailableCount = vehicles.length - availableCount

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const payload = {
        ...form,
        seatingCapacity: Number(form.seatingCapacity),
        facilities: form.facilities
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
      }

      const url = editingId
        ? `${API_URL}/api/vehicles/${editingId}`
        : `${API_URL}/api/vehicles`

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          ...headers,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save vehicle')
      }

      setMessage(data.message || 'Vehicle saved successfully!')
      resetForm()
      await fetchVehicles()
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (vehicle) => {
    setEditingId(vehicle._id)

    setForm({
      name: vehicle.name || '',
      category: vehicle.category || 'Car',
      description: vehicle.description || '',
      seatingCapacity: vehicle.seatingCapacity || '',
      airConditioned: vehicle.airConditioned || 'Not specified',
      facilities: vehicle.facilities?.join(', ') || '',
      available: vehicle.available,
    })

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this vehicle?')) {
      return
    }

    try {
      const response = await fetch(
        `${API_URL}/api/vehicles/${id}`,
        {
          method: 'DELETE',
          headers,
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Delete failed')
      }

      setMessage(data.message || 'Vehicle deleted successfully!')
      setSelectedVehicle(null)
      await fetchVehicles()
    } catch (error) {
      setMessage(error.message)
    }
  }

  const refreshSelectedVehicle = async (id) => {
    const updatedVehicles = await fetchVehicles()
    const updatedVehicle = updatedVehicles.find(
      (item) => item._id === id
    )

    setSelectedVehicle(updatedVehicle || null)
  }

  const handleImageUpload = async (e) => {
    e.preventDefault()

    if (!selectedVehicle || selectedFiles.length === 0) {
      setMessage('Please select images')
      return
    }

    const formData = new FormData()

    selectedFiles.forEach((file) => {
      formData.append('images', file)
    })

    setLoading(true)
    setMessage('')

    try {
      const response = await fetch(
        `${API_URL}/api/vehicles/${selectedVehicle._id}/images`,
        {
          method: 'POST',
          headers,
          body: formData,
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Image upload failed')
      }

      setMessage(data.message || 'Images uploaded successfully!')
      setSelectedFiles([])
      await refreshSelectedVehicle(selectedVehicle._id)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleImageDelete = async (imageId) => {
    if (!window.confirm('Delete this image permanently?')) {
      return
    }

    try {
      const vehicleId = selectedVehicle._id

      const response = await fetch(
        `${API_URL}/api/vehicles/${vehicleId}/images/${imageId}`,
        {
          method: 'DELETE',
          headers,
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Image delete failed')
      }

      setMessage(data.message || 'Image deleted successfully!')
      await refreshSelectedVehicle(vehicleId)
    } catch (error) {
      setMessage(error.message)
    }
  }

  const closePhotoModal = () => {
    setSelectedVehicle(null)
    setSelectedFiles([])
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-emerald-700">
              Fleet Management
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              Manage Vehicles
            </h1>
            <p className="mt-2 text-sm text-slate-500 md:text-base">
              Manage your travel fleet, vehicle details and photos.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              resetForm()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700"
          >
            <Plus size={19} />
            Add Vehicle
          </button>
        </div>

        {/* Message */}
        {message && (
          <div className="mb-6 flex items-start justify-between gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
            <span>{message}</span>
            <button
              type="button"
              onClick={() => setMessage('')}
              className="shrink-0"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Total Vehicles</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {vehicles.length}
                </h2>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                <Car size={25} />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">Vehicles registered in fleet</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Available</p>
                <h2 className="mt-2 text-3xl font-bold text-emerald-700">
                  {availableCount}
                </h2>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                <CheckCircle size={25} />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">Ready for customer bookings</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Unavailable</p>
                <h2 className="mt-2 text-3xl font-bold text-red-600">
                  {unavailableCount}
                </h2>
              </div>
              <div className="rounded-xl bg-red-50 p-3 text-red-600">
                <XCircle size={25} />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">Currently not available</p>
          </div>
        </div>

        {/* Vehicle Form */}
        <form
          onSubmit={handleSubmit}
          className="mb-10 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
        >
          <div className="border-b border-slate-100 bg-gradient-to-r from-emerald-50 to-white px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700">
                {editingId ? <Pencil size={22} /> : <Plus size={22} />}
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {editingId ? 'Edit Vehicle' : 'Add New Vehicle'}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter the vehicle information below.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 p-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Vehicle Name *
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Example: Toyota Innova Crysta"
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Vehicle Category *
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="Car">Car</option>
                <option value="Bus">Bus</option>
                <option value="Van">Van</option>
                <option value="Tempo Traveller">Tempo Traveller</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Seating Capacity *
              </label>
              <input
                name="seatingCapacity"
                type="number"
                min="1"
                value={form.seatingCapacity}
                onChange={handleChange}
                placeholder="Number of seats"
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Air Conditioning
              </label>
              <select
                name="airConditioned"
                value={form.airConditioned}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="Not specified">Not specified</option>
                <option value="AC">AC</option>
                <option value="Non-AC">Non-AC</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Facilities
              </label>
              <input
                name="facilities"
                value={form.facilities}
                onChange={handleChange}
                placeholder="WiFi, Music System, Luggage Space"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
              <p className="mt-1 text-xs text-slate-400">
                Separate each facility with a comma.
              </p>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Vehicle Description *
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe the vehicle..."
                required
                rows="4"
                className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-emerald-50 p-4 md:col-span-2">
              <input
                type="checkbox"
                name="available"
                checked={form.available}
                onChange={handleChange}
                className="h-5 w-5 accent-emerald-600"
              />
              <span>
                <span className="block font-semibold text-slate-800">
                  Vehicle Available
                </span>
                <span className="text-xs text-slate-500">
                  Allow customers to select this vehicle.
                </span>
              </span>
            </label>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-slate-100 bg-slate-50 px-6 py-5">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={18} />
              {loading
                ? 'Saving...'
                : editingId
                  ? 'Update Vehicle'
                  : 'Add Vehicle'}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-600 transition hover:bg-slate-100"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Vehicle List Header */}
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              All Vehicles
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Showing {filteredVehicles.length} of {vehicles.length} vehicles
            </p>
          </div>

          <button
            type="button"
            onClick={fetchVehicles}
            disabled={fetching}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={16} className={fetching ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search vehicle name or category..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-emerald-500"
          >
            <option value="All">All Categories</option>
            <option value="Car">Car</option>
            <option value="Bus">Bus</option>
            <option value="Van">Van</option>
            <option value="Tempo Traveller">Tempo Traveller</option>
          </select>
        </div>

        {/* Vehicle Cards */}
        {fetching && vehicles.length === 0 ? (
          <div className="rounded-2xl bg-white p-12 text-center text-slate-500">
            <RefreshCw size={28} className="mx-auto mb-3 animate-spin text-emerald-600" />
            Loading vehicles...
          </div>
        ) : filteredVehicles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <Car size={42} className="mx-auto mb-4 text-slate-300" />
            <h3 className="text-lg font-bold text-slate-800">
              No vehicles found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or add a new vehicle.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredVehicles.map((vehicle) => (
              <div
                key={vehicle._id}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  {vehicle.images?.[0]?.url ? (
                    <img
                      src={vehicle.images[0].url}
                      alt={vehicle.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-emerald-50 to-slate-100">
                      <ImagePlus size={48} className="text-emerald-200" />
                    </div>
                  )}

                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-emerald-800 shadow-sm">
                    {vehicle.category}
                  </span>

                  <span
                    className={`absolute right-4 top-4 rounded-full px-3 py-1.5 text-xs font-bold shadow-sm ${
                      vehicle.available
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {vehicle.available ? 'Available' : 'Unavailable'}
                  </span>

                  <div className="absolute bottom-4 right-4 rounded-lg bg-black/60 px-3 py-1.5 text-xs font-semibold text-white">
                    <Camera size={13} className="mr-1 inline" />
                    {vehicle.images?.length || 0} Photos
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold text-slate-900">
                    {vehicle.name}
                  </h3>

                  <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-6 text-slate-500">
                    {vehicle.description}
                  </p>

                  <div className="my-5 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-slate-50 p-3">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Users size={15} />
                        Seating
                      </div>
                      <p className="mt-1 font-bold text-slate-800">
                        {vehicle.seatingCapacity} Seats
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Wind size={15} />
                        AC Type
                      </div>
                      <p className="mt-1 font-bold text-slate-800">
                        {vehicle.airConditioned || 'Not specified'}
                      </p>
                    </div>
                  </div>

                  {vehicle.facilities?.length > 0 && (
                    <div className="mb-5 flex flex-wrap gap-2">
                      {vehicle.facilities.slice(0, 3).map((facility, index) => (
                        <span
                          key={`${facility}-${index}`}
                          className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-medium text-emerald-700"
                        >
                          {facility}
                        </span>
                      ))}
                      {vehicle.facilities.length > 3 && (
                        <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs text-slate-600">
                          +{vehicle.facilities.length - 3} more
                        </span>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(vehicle)}
                      className="flex items-center justify-center gap-1 rounded-xl bg-emerald-50 px-2 py-2.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-100 sm:text-sm"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedVehicle(vehicle)}
                      className="flex items-center justify-center gap-1 rounded-xl bg-slate-100 px-2 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-200 sm:text-sm"
                    >
                      <ImagePlus size={15} />
                      Photos
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(vehicle._id)}
                      className="flex items-center justify-center gap-1 rounded-xl bg-red-50 px-2 py-2.5 text-xs font-bold text-red-700 transition hover:bg-red-100 sm:text-sm"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Photo Management Modal */}
        {selectedVehicle && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) closePhotoModal()
            }}
          >
            <div className="my-6 max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Fleet Gallery
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-slate-900">
                    {selectedVehicle.name}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={closePhotoModal}
                  className="rounded-xl bg-slate-100 p-2.5 text-slate-600 transition hover:bg-red-50 hover:text-red-600"
                >
                  <X size={21} />
                </button>
              </div>

              <div className="p-6">
                <form onSubmit={handleImageUpload}>
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-emerald-200 bg-emerald-50/50 p-8 text-center transition hover:border-emerald-400 hover:bg-emerald-50">
                    <div className="mb-3 rounded-2xl bg-white p-4 text-emerald-700 shadow-sm">
                      <Upload size={30} />
                    </div>
                    <span className="font-bold text-slate-800">
                      Choose Vehicle Images
                    </span>
                    <span className="mt-2 text-sm text-slate-500">
                      JPG, PNG or WEBP · Maximum 5 MB per image
                    </span>

                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      className="hidden"
                      onChange={(e) =>
                        setSelectedFiles(Array.from(e.target.files || []))
                      }
                    />
                  </label>

                  {selectedFiles.length > 0 && (
                    <div className="mt-4 rounded-xl bg-slate-50 p-4">
                      <p className="mb-3 text-sm font-bold text-slate-700">
                        {selectedFiles.length} image(s) selected
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {selectedFiles.map((file, index) => (
                          <span
                            key={`${file.name}-${index}`}
                            className="max-w-full truncate rounded-lg bg-white px-3 py-2 text-xs text-slate-600"
                          >
                            {file.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading || selectedFiles.length === 0}
                    className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Upload size={17} />
                    {loading ? 'Uploading...' : 'Upload Images'}
                  </button>
                </form>

                <div className="mb-4 mt-9 flex items-center justify-between">
                  <h3 className="font-bold text-slate-900">
                    Uploaded Photos
                  </h3>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                    {selectedVehicle.images?.length || 0} Images
                  </span>
                </div>

                {selectedVehicle.images?.length > 0 ? (
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {selectedVehicle.images.map((image) => (
                      <div
                        key={image._id}
                        className="group relative overflow-hidden rounded-xl bg-slate-100"
                      >
                        <img
                          src={image.url}
                          alt={selectedVehicle.name}
                          className="h-36 w-full object-cover transition duration-300 group-hover:scale-105"
                        />

                        <button
                          type="button"
                          onClick={() => handleImageDelete(image._id)}
                          className="absolute right-2 top-2 rounded-lg bg-red-600 p-2 text-white shadow-lg transition hover:bg-red-700"
                          title="Delete image"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl bg-slate-50 p-8 text-center">
                    <ImagePlus
                      size={35}
                      className="mx-auto mb-3 text-slate-300"
                    />
                    <p className="text-sm text-slate-500">
                      No photos uploaded yet.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default AdminVehicles
